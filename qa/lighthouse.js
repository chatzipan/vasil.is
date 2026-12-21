/*
 * Runs Lighthouse (the page audit of Chrome) on one page of each kind, as a
 * mobile phone on a slow connection. Every page needs 95 points or more in
 * all four categories. Build the site first, then run:  npm run qa:lighthouse
 *
 * Lighthouse is not a dependency of this project. "npx" loads it when the
 * script runs, so the first run needs the internet.
 */
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const { publicDir, start } = require('./server')

const lighthouse = 'lighthouse@12'
const minimum = 95
const categories = ['performance', 'accessibility', 'best-practices', 'seo']

// One page of each kind
const samplePages = [
  '/',
  '/de/',
  '/about/',
  '/projects/',
  '/projects/sanitas/',
  '/projects/stealth-ai/',
  '/projects/xing/',
]

/*
 * Runs Lighthouse on one address. Not with spawnSync: that would stop this
 * process, and the web server of this process has to answer Lighthouse.
 */
const audit = (url, report) =>
  new Promise(resolve => {
    const child = spawn(
      'npx',
      [
        '--yes',
        lighthouse,
        url,
        '--quiet',
        '--output=json',
        `--output-path=${report}`,
        `--only-categories=${categories.join(',')}`,
        '--chrome-flags=--headless=new',
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    )
    let errors = ''

    child.stderr.on('data', data => {
      errors += data
    })
    child.on('close', status => resolve({ errors, status }))
  })

const run = async () => {
  if (!fs.existsSync(path.join(publicDir, 'index.html'))) {
    console.error('No build found. Run "npm run build" first.')
    process.exit(1)
  }

  const server = await start()
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'lighthouse-'))
  const low = []

  console.log(`page  ${categories.join('  ')}`)

  for (const address of samplePages) {
    const report = path.join(folder, 'report.json')
    const result = await audit(server.url + address, report)

    if (result.status !== 0 || !fs.existsSync(report)) {
      console.error(result.errors)
      low.push(`${address}: Lighthouse did not run`)
      continue
    }

    const data = JSON.parse(fs.readFileSync(report, 'utf8'))
    const scores = categories.map(id =>
      Math.round(data.categories[id].score * 100)
    )

    console.log(`${address}  ${scores.join('  ')}`)

    categories.forEach((id, index) => {
      if (scores[index] < minimum) {
        // The audits that cost points, so the reason is in the output
        const failed = data.categories[id].auditRefs
          .filter(ref => ref.weight > 0 && data.audits[ref.id].score !== null)
          .filter(ref => data.audits[ref.id].score < 0.9)
          .map(
            ref => `${ref.id} (${data.audits[ref.id].displayValue || 'failed'})`
          )

        low.push(`${address}: ${id} ${scores[index]} — ${failed.join(', ')}`)
      }
    })
  }

  fs.rmSync(folder, { force: true, recursive: true })
  await server.stop()

  if (low.length) {
    console.log(`\nBelow ${minimum}:\n`)
    low.forEach(line => console.log(`- ${line}`))
    process.exit(1)
  }

  console.log(`\nEvery page has ${minimum} or more in all four categories.`)
}

run()
