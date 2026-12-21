/*
 * Opens every built page in a real browser (Chrome) and checks it.
 * Build the site first, then run:  npm run qa
 *
 * For every page, in every language:
 *   - smoke test on a desktop and a mobile screen: the page answers, has the
 *     right language, a title, one main heading and content, no year from
 *     2020 on, no browser error, no request that fails, no request to
 *     another server, no sideways scrolling
 *   - the text is there without JavaScript
 *   - axe finds no accessibility problem (WCAG 2.1 A and AA), in the light
 *     and in the dark theme
 * For one page of each kind:
 *   - keyboard: every stop of the Tab key is visible and shows the focus
 *   - reduced motion: nothing moves when the visitor asked for that
 * For the home page: the arrow that shows that the page scrolls, and the
 * "Projects" button with its menu.
 * For the page of all projects: every client is there, on the first screen.
 * For a new project page: the logo of the client in the colour panel.
 * For the build: no PDF file, no link to a PDF, and a "page not found" page.
 *
 * It prints every problem and ends with exit code 1 if there is one.
 * Background: docs/adr/0012-qa-checks-in-a-real-browser.md
 */
const fs = require('node:fs')
const path = require('node:path')

const axe = require('axe-core')
const { chromium } = require('playwright-core')

const config = require('../gatsby-config')
const { projects } = require('../src/content/projects')
const { notFound } = require('../src/content/seo')
const content = require('../src/content/site')
const { languageOfPath } = require('../src/utils/languages')

const locales = {
  de: require('../src/locales/de/translations.json'),
  en: require('../src/locales/en-GB/translations.json'),
}
const { pages, publicDir, start } = require('./server')

const desktop = { height: 800, width: 1280 }
const mobile = { height: 844, width: 390 }
const accessibilityRules = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

// One page of each kind, for the checks that take longer
const samplePages = [
  '/',
  '/about/',
  '/projects/',
  '/projects/sanitas/',
  '/projects/xing/',
  '/de/',
]

// The older clients on the page of all projects
const oldClients = [
  ...config.siteMetadata.mainProjects,
  ...config.siteMetadata.otherProjects,
].map(({ client }) => client)

const problems = []
const problem = (page, check, detail) =>
  problems.push(`${page}  [${check}]  ${detail}`)

// Opens a page and collects what goes wrong while it loads
const open = async (context, site, address) => {
  const page = await context.newPage()
  const seen = { errors: [], failed: [], foreign: [] }

  page.on('pageerror', error => seen.errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') {
      seen.errors.push(message.text())
    }
  })
  page.on('requestfailed', request => seen.failed.push(request.url()))
  page.on('response', response => {
    if (response.status() >= 400 && response.url() !== site + address) {
      seen.failed.push(`${response.status()} ${response.url()}`)
    }
  })
  page.on('request', request => {
    const url = request.url()

    if (!url.startsWith(site) && !/^(data|blob|about):/.test(url)) {
      seen.foreign.push(url)
    }
  })

  const response = await page.goto(site + address, { waitUntil: 'load' })

  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)

  return { page, seen, status: response.status() }
}

const smoke = async (context, site, address, screen) => {
  const { page, seen, status } = await open(context, site, address)
  const check = `smoke ${screen}`
  const facts = await page.evaluate(() => ({
    font: document.fonts.check('16px "IBM Plex Mono"'),
    headings: document.querySelectorAll('h1').length,
    lang: document.documentElement.lang,
    sideways:
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
    graphics: document.querySelectorAll('main svg, main img').length,
    text: document.querySelector('main')
      ? document.querySelector('main').innerText.trim().length
      : 0,
    title: document.title.trim(),
    // Hard rule 2 of CLAUDE.md: the site is not a timeline
    years: (document.body.innerText.match(/\b20[2-9]\d\b/g) || []).join(' '),
  }))

  if (status !== 200) problem(address, check, `status ${status}`)
  if (facts.lang !== languageOfPath(address)) {
    problem(address, check, `language is "${facts.lang}"`)
  }
  if (!facts.title) problem(address, check, 'no title')
  if (facts.headings !== 1) {
    problem(address, check, `${facts.headings} main headings (h1), not 1`)
  }
  // A page shows text, or pictures like the logos of the clients
  if (facts.text < 80 && facts.graphics < 5) {
    problem(address, check, `only ${facts.text} characters of text`)
  }
  if (facts.years) {
    problem(address, check, `a year from 2020 on is visible: ${facts.years}`)
  }
  if (!facts.font) problem(address, check, 'the font did not load')
  if (facts.sideways) problem(address, check, 'the page scrolls sideways')
  seen.errors.forEach(error => problem(address, check, `error: ${error}`))
  seen.failed.forEach(url => problem(address, check, `failed: ${url}`))
  seen.foreign.forEach(url => problem(address, check, `other server: ${url}`))

  return page
}

const accessibility = async (page, address, theme) => {
  await page.evaluate(axe.source)

  const { violations } = await page.evaluate(
    rules => window.axe.run({ runOnly: { type: 'tag', values: rules } }),
    accessibilityRules
  )

  violations.forEach(({ id, nodes }) =>
    problem(
      address,
      `axe ${theme}`,
      `${id}: ${nodes.length} element(s), first: ${nodes[0].target.join(' ')}`
    )
  )
}

const withoutJavaScript = async (browser, site, address) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: desktop,
  })
  const page = await context.newPage()

  await page.goto(site + address, { waitUntil: 'load' })

  const text = await page.locator('main').innerText()
  const graphics = await page.locator('main svg, main img').count()

  if (text.trim().length < 80 && graphics < 5) {
    problem(address, 'no JavaScript', 'the page has no text')
  }

  await context.close()
}

/*
 * Presses Tab until the focus is back at the start. Every stop has to be
 * visible on the screen and has to show that it has the focus.
 */
const keyboard = async (browser, site, address) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: desktop,
  })
  const { page } = await open(context, site, address)
  const stops = []

  for (let count = 0; count < 80; count++) {
    await page.keyboard.press('Tab')

    const stop = await page.evaluate(() => {
      const element = document.activeElement

      if (!element || element === document.body) {
        return undefined
      }

      const box = element.getBoundingClientRect()
      const style = getComputedStyle(element)
      const centre = document.elementFromPoint(
        box.left + box.width / 2,
        box.top + box.height / 2
      )

      return {
        covered: !(
          centre &&
          (element.contains(centre) || centre.contains(element))
        ),
        focusShown:
          (style.outlineStyle !== 'none' &&
            parseFloat(style.outlineWidth) > 0) ||
          style.boxShadow !== 'none',
        inView:
          box.width > 0 &&
          box.height > 0 &&
          box.bottom > 0 &&
          box.right > 0 &&
          box.top < window.innerHeight &&
          box.left < window.innerWidth,
        name: `${element.tagName.toLowerCase()} "${(
          element.innerText ||
          element.getAttribute('aria-label') ||
          element.getAttribute('title') ||
          ''
        )
          .trim()
          .slice(0, 30)}"`,
        visible: style.visibility !== 'hidden' && style.opacity !== '0',
      }
    })

    if (!stop) {
      break
    }

    stops.push(stop)
  }

  if (stops.length < 3) {
    problem(address, 'keyboard', `only ${stops.length} stops of the Tab key`)
  }

  stops.forEach(stop => {
    if (!stop.inView || !stop.visible) {
      problem(
        address,
        'keyboard',
        `${stop.name} gets the focus but is not visible`
      )
    } else if (stop.covered) {
      problem(address, 'keyboard', `${stop.name} is covered by something else`)
    }
    if (!stop.focusShown) {
      problem(address, 'keyboard', `${stop.name} does not show the focus`)
    }
  })

  await context.close()

  return stops.length
}

// With "reduce motion" switched on, nothing may still be moving
const reducedMotion = async (browser, site, address) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: desktop,
  })
  const { page } = await open(context, site, address)
  const moving = await page.evaluate(() =>
    document
      .getAnimations()
      .filter(animation => animation.playState === 'running')
      .map(animation => {
        const target = animation.effect && animation.effect.target

        return `${animation.animationName || animation.transitionProperty} on ${
          target ? target.tagName.toLowerCase() : '?'
        }.${target ? target.className : ''}`
      })
  )

  moving.forEach(name =>
    problem(address, 'reduced motion', `still moving: ${name}`)
  )

  await context.close()
}

const files = () => {
  // Only files: the build also has folders with a name like "404.html"
  const all = fs
    .readdirSync(publicDir, { recursive: true })
    .filter(file => fs.statSync(path.join(publicDir, file)).isFile())

  all
    .filter(file => /\.pdf$/i.test(file))
    .forEach(file => problem(file, 'files', 'a PDF file is in the build'))

  all
    .filter(file => file.endsWith('.html'))
    .forEach(file => {
      const html = fs.readFileSync(path.join(publicDir, file), 'utf8')

      if (/href="[^"]*\.pdf/i.test(html)) {
        problem(file, 'files', 'the page links to a PDF')
      }
    })
}

// An unknown address gets the "page not found" page, also after the
// JavaScript of the site has started
const unknownAddress = async (browser, site) => {
  const address = '/this-page-does-not-exist/'
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: desktop,
  })
  const page = await context.newPage()
  const response = await page.goto(site + address, { waitUntil: 'load' })

  await page.waitForTimeout(1000)

  const facts = await page.evaluate(() => ({
    canonical: document.querySelectorAll('link[rel=canonical]').length,
    heading: document.querySelector('h1')
      ? document.querySelector('h1').innerText
      : '',
    robots: document.querySelector('meta[name=robots]')
      ? document.querySelector('meta[name=robots]').content
      : '',
    title: document.title,
  }))

  if (response.status() !== 404) {
    problem(address, 'not found', `status ${response.status()}, not 404`)
  }
  if (!facts.heading.includes(notFound.en.title)) {
    problem(address, 'not found', `the heading is "${facts.heading}"`)
  }
  if (!facts.title.includes(notFound.en.title)) {
    problem(address, 'not found', `the title is "${facts.title}"`)
  }
  if (facts.robots !== 'noindex' || facts.canonical) {
    problem(address, 'not found', 'the page is open to search engines')
  }

  await context.close()
}

// The home page shows an arrow on the first screen. It leads to the first
// section below the hero.
// The page of all projects: every client is there, and the whole list with
// the line below it fits on the first screen
const allProjects = async (browser, site, address, screen) => {
  const context = await browser.newContext({
    hasTouch: screen === mobile,
    isMobile: screen === mobile,
    viewport: screen,
  })
  const page = await context.newPage()
  const name = `${screen.width}px`
  // A project without a logo is not on this page
  const expected = new Set([
    ...oldClients,
    ...projects.filter(({ logo }) => logo).map(({ logo }) => logo.name),
  ]).size

  await page.goto(site + address, { waitUntil: 'load' })
  await page.waitForTimeout(3500)

  const seen = await page.evaluate(() => {
    const box = element => element.getBoundingClientRect()
    const entries = [...document.querySelectorAll('main > svg, main > img')]

    return {
      bottom: Math.max(
        ...[...document.querySelectorAll('main > *')].map(
          element => box(element).bottom
        )
      ),
      count: entries.length,
      empty: entries.filter(
        element => box(element).width < 20 || box(element).height < 5
      ).length,
      text: document.querySelector('main').innerText,
    }
  })
  if (seen.count !== expected) {
    problem(
      address,
      'all projects',
      `${name}: ${seen.count} clients, expected ${expected}`
    )
  }

  if (seen.empty) {
    problem(
      address,
      'all projects',
      `${name}: ${seen.empty} logo(s) without a size`
    )
  }

  if (/stealth/i.test(seen.text)) {
    problem(address, 'all projects', `${name}: names the client in stealth`)
  }

  if (seen.bottom > screen.height) {
    const bottom = Math.round(seen.bottom)

    problem(address, 'all projects', `${name}: the list ends at ${bottom}px`)
  }

  await context.close()
}

// A new project page: the colour panel shows the logo of the client, and the
// page still has its name as the main heading. A project without a logo
// shows the name as text.
const panelLogo = async (browser, site, project) => {
  const address = `/projects/${project.id}/`
  const context = await browser.newContext({ viewport: desktop })
  const page = await context.newPage()

  await page.goto(site + address, { waitUntil: 'load' })
  await page.waitForTimeout(1500)

  const seen = await page.evaluate(() => {
    const logo = document.querySelector('main header svg')
    const heading = document.querySelector('main header h1')
    const box = element => element.getBoundingClientRect()

    return {
      heading: heading ? heading.textContent : '',
      headingHeight: heading ? box(heading).height : 0,
      hidden: logo ? logo.getAttribute('aria-hidden') : '',
      logo: logo ? [box(logo).width, box(logo).height] : undefined,
    }
  })
  const card = content.work.projects.find(({ id }) => id === project.id)
  const name = card.name.en || card.name

  if (seen.heading !== name) {
    problem(address, 'panel', `the main heading is "${seen.heading}"`)
  }

  if (!project.logo) {
    if (seen.logo) {
      problem(address, 'panel', 'a logo, but this project has none')
    }

    if (seen.headingHeight < 20) {
      problem(address, 'panel', 'the name of the project does not show')
    }
  } else if (!seen.logo || seen.logo[0] < 100 || seen.logo[1] < 20) {
    problem(address, 'panel', 'no logo, or it is too small')
  } else if (seen.hidden !== 'true') {
    problem(address, 'panel', 'a screen reader reads the logo and the name')
  }

  await context.close()
}

// The home page has the "Projects" button. It opens the menu with all
// project pages, and a link in the menu leads to its page.
const projectsMenu = async (browser, site, address, screen) => {
  const context = await browser.newContext({
    hasTouch: screen === mobile,
    isMobile: screen === mobile,
    viewport: screen,
  })
  const page = await context.newPage()
  const name = `${screen.width}px`
  const label = locales[languageOfPath(address)].LABEL_PROJECTS

  await page.goto(site + address, { waitUntil: 'load' })
  await page.waitForTimeout(1500)

  const button = page.getByRole('button', { name: label, exact: true })
  const link = page.locator('nav ul a').first()
  const onScreen = async locator => {
    const box = await locator.boundingBox()

    return box && box.x >= 0 && box.x + box.width <= screen.width
  }

  if (!(await button.count()) || !(await onScreen(button))) {
    problem(address, 'projects menu', `${name}: no "${label}" button`)
  } else if (await onScreen(link)) {
    problem(address, 'projects menu', `${name}: the menu is open at the start`)
  } else {
    await button.click()
    await page.waitForTimeout(1200)

    if (!(await onScreen(link))) {
      problem(address, 'projects menu', `${name}: the menu does not open`)
    } else {
      await link.click()
      await page
        .waitForURL(/\/projects\/[a-z-]+\/$/, { timeout: 8000 })
        .catch(() =>
          problem(address, 'projects menu', `${name}: the link leads nowhere`)
        )
    }
  }

  await context.close()
}

const scrollHint = async (browser, site, address, screen) => {
  const context = await browser.newContext({
    hasTouch: screen === mobile,
    isMobile: screen === mobile,
    viewport: screen,
  })
  const page = await context.newPage()
  const name = `${screen.width}px`

  await page.goto(site + address, { waitUntil: 'load' })
  await page.waitForTimeout(1500)

  const arrow = page.locator('main a[href="#work"]')
  const box = await arrow.boundingBox()

  if (!box || box.y < screen.height / 2 || box.y + box.height > screen.height) {
    problem(address, 'scroll hint', `${name}: not on the first screen`)
  } else if (!(await arrow.getAttribute('aria-label'))) {
    problem(address, 'scroll hint', `${name}: the arrow has no name`)
  } else {
    await arrow.click()
    await page.waitForTimeout(1500)

    const top = await page.evaluate(
      () => document.getElementById('work').getBoundingClientRect().top
    )

    if (top < -1 || top > screen.height / 2) {
      problem(address, 'scroll hint', `${name}: the section is at ${top}px`)
    }
  }

  await context.close()
}

const run = async () => {
  if (!fs.existsSync(path.join(publicDir, 'index.html'))) {
    console.error('No build found. Run "npm run build" first.')
    process.exit(1)
  }

  const server = await start()
  const browser = await chromium.launch({ channel: 'chrome' })
  const all = pages()
  const contexts = {
    dark: await browser.newContext({
      reducedMotion: 'reduce',
      viewport: desktop,
    }),
    desktop: await browser.newContext({
      reducedMotion: 'reduce',
      viewport: desktop,
    }),
    mobile: await browser.newContext({
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce',
      viewport: mobile,
    }),
  }

  // The site reads the theme from the storage of the browser
  await contexts.dark.addInitScript(() =>
    window.localStorage.setItem('theme', 'dark')
  )

  for (const address of all) {
    const onDesktop = await smoke(
      contexts.desktop,
      server.url,
      address,
      'desktop'
    )

    await accessibility(onDesktop, address, 'light')
    await onDesktop.close()

    const inDark = (await open(contexts.dark, server.url, address)).page

    await accessibility(inDark, address, 'dark')
    await inDark.close()

    await (await smoke(contexts.mobile, server.url, address, 'mobile')).close()
    await withoutJavaScript(browser, server.url, address)
    process.stdout.write('.')
  }

  const stops = []

  for (const address of samplePages) {
    stops.push(`${address} ${await keyboard(browser, server.url, address)}`)
    await reducedMotion(browser, server.url, address)
  }

  for (const address of ['/', '/de/']) {
    await scrollHint(browser, server.url, address, desktop)
    await scrollHint(browser, server.url, address, mobile)
    await projectsMenu(browser, server.url, address, desktop)
    await projectsMenu(browser, server.url, address, mobile)
  }

  for (const address of ['/projects/', '/de/projects/']) {
    await allProjects(browser, server.url, address, desktop)
    await allProjects(browser, server.url, address, mobile)
  }

  for (const project of projects) {
    await panelLogo(browser, server.url, project)
  }

  files()
  await unknownAddress(browser, server.url)
  await browser.close()
  await server.stop()

  console.log(`\n${all.length} pages checked.`)
  console.log(`Stops of the Tab key: ${stops.join(', ')}`)

  if (problems.length) {
    console.log(`\n${problems.length} problem(s):\n`)
    problems.forEach(line => console.log(`- ${line}`))
    process.exit(1)
  }

  console.log('No problem found.')
}

run()
