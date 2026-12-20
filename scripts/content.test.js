const assert = require('node:assert')
const { test } = require('node:test')

const site = require('../src/content/site')
const { languages } = require('../src/utils/languages')

// Every { en, de, el } object in the content, with the path to it
const collectTexts = (value, path = 'site', found = []) => {
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      collectTexts(item, `${path}[${index}]`, found)
    )
  } else if (value && typeof value === 'object') {
    if ('en' in value) {
      found.push({ path, text: value })
    } else {
      Object.entries(value).forEach(([key, item]) =>
        collectTexts(item, `${path}.${key}`, found)
      )
    }
  }

  return found
}

const texts = collectTexts(site)
const allStrings = JSON.stringify(site)

test('every text exists in every language', () => {
  const missing = texts.filter(({ text }) =>
    languages.some(language => !text[language] || !text[language].trim())
  )

  assert.deepStrictEqual(
    missing.map(({ path }) => path),
    []
  )
})

test('German uses Swiss spelling: ss, not ß', () => {
  const withEszett = texts.filter(({ text }) => text.de.includes('ß'))

  assert.deepStrictEqual(
    withEszett.map(({ path }) => path),
    []
  )
})

test('the site is not a timeline: no year from 2020 on, no "currently"', () => {
  assert.doesNotMatch(allStrings, /\b20[2-9]\d\b/)
  assert.doesNotMatch(
    allStrings,
    /currently|at the moment|derzeit|aktuell|zurzeit|momentan|αυτή τη στιγμή|επί του παρόντος/i
  )
})

test('every project belongs to a theme and has a stack', () => {
  const themes = site.work.themes.map(({ id }) => id)

  site.work.projects.forEach(project => {
    assert.ok(themes.includes(project.theme), project.id)
    assert.ok(project.stack.length > 0, project.id)
  })
})

test('the client list is in alphabetical order', () => {
  const names = site.clients.names
  const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en'))

  assert.deepStrictEqual(names, sorted)
})

test('no phone number and no postal address in the content', () => {
  assert.doesNotMatch(allStrings, /\+\d{6,}|\b\d{4,5} [A-ZÄÖÜ][a-zäöü]+,/)
})

test('every linked project page exists', () => {
  const fs = require('node:fs')
  const path = require('node:path')

  site.work.more.pages.forEach(({ id }) => {
    const file = path.join(__dirname, '../src/pages/projects', `${id}.js`)

    assert.ok(fs.existsSync(file), id)
  })
})
