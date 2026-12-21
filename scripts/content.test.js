const assert = require('node:assert')
const { test } = require('node:test')

const fs = require('node:fs')
const path = require('node:path')

const projectPages = require('../src/content/projects')
const site = require('../src/content/site')
const { languages } = require('../src/utils/languages')

// Every { en, de } object in the content, with the path to it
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

const texts = [...collectTexts(site), ...collectTexts(projectPages, 'projects')]
const allStrings = JSON.stringify([site, projectPages])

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

test('German says "KI" in compound words, not "AI"', () => {
  // "AI Agentic Engineer" and "Vercel AI SDK" are names and stay
  const withAi = texts.filter(({ text }) => /\bAI-/.test(text.de))

  assert.deepStrictEqual(
    withAi.map(({ path }) => path),
    []
  )
})

test('German addresses the reader with "Sie"', () => {
  const informal = texts.filter(({ text }) =>
    /\b(du|dich|dir|dein\w*|euch|euer|eure\w*)\b/i.test(text.de)
  )

  assert.deepStrictEqual(
    informal.map(({ path }) => path),
    []
  )
})

test('the site is not a timeline: no year from 2020 on, no "currently"', () => {
  assert.doesNotMatch(allStrings, /\b20[2-9]\d\b/)
  assert.doesNotMatch(
    allStrings,
    /currently|at the moment|derzeit|aktuell|zurzeit|momentan/i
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
  site.work.more.pages.forEach(({ id }) => {
    const file = path.join(__dirname, '../src/pages/projects', `${id}.js`)

    assert.ok(fs.existsSync(file), id)
  })
})

test('every new project page has a card, a page file and its texts', () => {
  const cards = site.work.projects.map(({ id }) => id)

  projectPages.projects.forEach(project => {
    const file = path.join(
      __dirname,
      '../src/pages/projects',
      `${project.id}.js`
    )

    assert.ok(cards.includes(project.id), `${project.id}: no card`)
    assert.ok(fs.existsSync(file), `${project.id}: no page file`)
    assert.ok(project.role, `${project.id}: no role`)
    assert.ok(project.built.length > 0, `${project.id}: nothing built`)
    assert.ok(project.stack.length > 0, `${project.id}: no stack`)
  })
})

test('every older project page has a description', () => {
  site.work.more.pages.forEach(({ id }) => {
    const project = projectPages.olderProjects[id]

    assert.ok(project, `${id}: no description`)
    assert.ok(project.summary, `${id}: no summary`)
    assert.ok(project.task, `${id}: no task`)
    assert.ok(project.built.length > 0, `${id}: nothing built`)
    assert.ok(project.stack.length > 0, `${id}: no stack`)
  })
})

test('the home page and the new project pages are long pages', () => {
  const { isLongPage } = projectPages

  assert.ok(isLongPage('/'))
  assert.ok(isLongPage('/projects/axa/'))
  assert.ok(isLongPage('/projects/axa'))
  assert.ok(!isLongPage('/projects/xing/'))
  assert.ok(!isLongPage('/projects/'))
  assert.ok(!isLongPage('/about/'))
})
