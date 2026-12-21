const assert = require('node:assert')
const { test } = require('node:test')

const fs = require('node:fs')
const path = require('node:path')

const {
  alternates,
  descriptionLength,
  pageMeta,
  pageUrl,
  personJsonLd,
  shareImage,
} = require('../src/content/seo')
const site = require('../src/content/site')
const { languages } = require('../src/utils/languages')

const root = path.join(__dirname, '..')
const siteUrl = 'https://vasil.is'

// Every page as an address without language: src/pages/projects/xing.js is /projects/xing/
const pagesDir = path.join(root, 'src/pages')
const pages = fs
  .readdirSync(pagesDir, { recursive: true })
  .filter(file => file.endsWith('.js'))
  .map(file => '/' + file.replace(/(^|\/)index\.js$|\.js$/, ''))
  .map(address => (address.endsWith('/') ? address : address + '/'))

const allMeta = pages.flatMap(page =>
  languages.map(language => ({
    ...pageMeta(page, language),
    language,
    page,
  }))
)

test('every page has a title and a description in every language', () => {
  allMeta.forEach(({ description, language, page, title }) => {
    assert.ok(title && title.trim(), `${page} ${language}`)
    assert.ok(description && description.trim(), `${page} ${language}`)
  })
})

test('no two pages of one language share a title or a description', () => {
  languages.forEach(language => {
    const ofLanguage = allMeta.filter(meta => meta.language === language)

    ;['title', 'description'].forEach(key => {
      const values = ofLanguage.map(meta => meta[key])

      assert.deepStrictEqual(values, [...new Set(values)], `${key} ${language}`)
    })
  })
})

test('a description fits into a search result and ends as a full text', () => {
  allMeta.forEach(({ description, language, page }) => {
    assert.ok(description.length <= descriptionLength, `${page} ${language}`)
    assert.match(description, /[.…)]$/, `${page} ${language}`)
  })
})

test('titles and descriptions follow the rules: no year from 2020 on, no "currently"', () => {
  const strings = JSON.stringify(allMeta)

  assert.doesNotMatch(strings, /\b20[2-9]\d\b/)
  assert.doesNotMatch(
    strings,
    /currently|at the moment|derzeit|aktuell|zurzeit|momentan|αυτή τη στιγμή|επί του παρόντος/i
  )
})

test('the address of a page has the language prefix and ends with a slash', () => {
  assert.strictEqual(pageUrl(siteUrl, '/', 'en'), 'https://vasil.is/')
  assert.strictEqual(pageUrl(siteUrl, '/', 'de'), 'https://vasil.is/de/')
  assert.strictEqual(
    pageUrl(siteUrl, '/projects/xing', 'el'),
    'https://vasil.is/el/projects/xing/'
  )
})

test('a page names itself in every language, and English as the default', () => {
  assert.deepStrictEqual(alternates(siteUrl, '/about/'), [
    { lang: 'en', url: 'https://vasil.is/about/' },
    { lang: 'de', url: 'https://vasil.is/de/about/' },
    { lang: 'el', url: 'https://vasil.is/el/about/' },
    { lang: 'x-default', url: 'https://vasil.is/about/' },
  ])
})

test('the structured data has no phone, no address, no email and no employer', () => {
  languages.forEach(language => {
    const data = personJsonLd(siteUrl, language)
    const json = JSON.stringify(data)
    const person = data['@graph'].find(item => item['@type'] === 'Person')

    assert.strictEqual(person.name, site.person.name.en)
    assert.strictEqual(person.jobTitle, site.hero.headline)
    assert.doesNotMatch(
      json,
      /telephone|faxNumber|address|email|worksFor|birthDate|homeLocation|workLocation/i
    )
    assert.ok(!json.includes(site.person.email))
    assert.doesNotMatch(json, /\+\d{6,}/)
  })
})

test('the share image exists and has the size that the page states', () => {
  const file = path.join(root, 'static', shareImage.path)
  const header = fs.readFileSync(file).subarray(0, 24)

  // A PNG file states its width and height in bytes 16 to 23
  assert.strictEqual(header.subarray(1, 4).toString(), 'PNG')
  assert.strictEqual(header.readUInt32BE(16), shareImage.width)
  assert.strictEqual(header.readUInt32BE(20), shareImage.height)
})

test('robots.txt allows every page and names the sitemap', () => {
  const robots = fs.readFileSync(path.join(root, 'static/robots.txt'), 'utf8')

  assert.match(robots, /^User-agent: \*$/m)
  assert.doesNotMatch(robots, /^Disallow: \/.*$/m)
  assert.match(robots, /^Sitemap: https:\/\/vasil\.is\/sitemap-index\.xml$/m)
})
