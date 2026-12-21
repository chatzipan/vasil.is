const assert = require('node:assert')
const { test } = require('node:test')

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

// The rules of static/_redirects: [old address, new address, status]
const rules = fs
  .readFileSync(path.join(root, 'static/_redirects'), 'utf8')
  .split('\n')
  .map(line => line.trim())
  .filter(line => line && !line.startsWith('#'))
  .map(line => line.split(/\s+/))

// The pages that exist, as addresses: src/pages/projects/xing.js is /projects/xing/
const pagesDir = path.join(root, 'src/pages')
const pages = fs
  .readdirSync(pagesDir, { recursive: true })
  .filter(file => file.endsWith('.js'))
  .map(file => '/' + file.replace(/(^|\/)index\.js$|\.js$/, ''))
  .map(address => (address.endsWith('/') ? address : address + '/'))

test('every redirect has an old address, a new address and status 301', () => {
  assert.ok(rules.length > 0)

  rules.forEach(rule => {
    assert.strictEqual(rule.length, 3, rule.join(' '))
    assert.match(rule[0], /^\//, rule.join(' '))
    assert.match(rule[1], /^\//, rule.join(' '))
    assert.strictEqual(rule[2], '301', rule.join(' '))
  })
})

test('no old address has two redirects', () => {
  const sources = rules.map(([from]) => from)

  assert.deepStrictEqual(sources, [...new Set(sources)])
})

test('no redirect starts at a page that exists', () => {
  const shadowed = rules
    .map(([from]) => (from.endsWith('/') ? from : from + '/'))
    .filter(from => pages.includes(from))

  assert.deepStrictEqual(shadowed, [])
})

test('every redirect leads to a page, a section or a file that exists', () => {
  const home = fs.readFileSync(path.join(pagesDir, 'index.js'), 'utf8')
  // Files that the build writes, so they are not in src/pages
  const builtFiles = ['/sitemap-index.xml']

  // A rule with ":splat" has its own test below
  const fixed = rules.filter(([, to]) => !to.includes(':splat'))

  fixed.forEach(([, to]) => {
    const [address, section] = to.split('#')

    assert.ok(
      builtFiles.includes(address) ||
        pages.includes(address.endsWith('/') ? address : address + '/'),
      to
    )

    if (section) {
      assert.strictEqual(address, '/', to)
      assert.ok(home.includes(`id="${section}"`), to)
    }
  })
})

// Where a rule list sends an address, the way Netlify reads the rules:
// the first rule that fits wins, "*" fits any rest, ":splat" is that rest
const follow = address => {
  for (const [from, to] of rules) {
    if (from === address) {
      return to
    }

    if (from.endsWith('/*') && address.startsWith(from.slice(0, -1))) {
      return to.replace(':splat', address.slice(from.length - 1))
    }
  }

  return undefined
}

test('every page of the removed Greek version leads to the English page', () => {
  assert.strictEqual(follow('/el'), '/')

  pages.forEach(page => {
    assert.strictEqual(follow(`/el${page}`), page)
  })
})

test('the CV is sent on request only: no redirect leads to a PDF', () => {
  rules.forEach(([, to]) => assert.doesNotMatch(to, /\.pdf/i, to))
})
