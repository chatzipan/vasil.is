const assert = require('node:assert')
const { test } = require('node:test')

const de = require('../src/locales/de/translations.json')
const en = require('../src/locales/en-GB/translations.json')
const {
  languageOfPath,
  localizePath,
  nextLanguage,
  stripLanguage,
} = require('../src/utils/languages')

test('all languages have the same text keys', () => {
  assert.deepStrictEqual(Object.keys(de).sort(), Object.keys(en).sort())
})

test('German uses Swiss spelling: ss, not ß', () => {
  const withEszett = Object.entries(de).filter(([, text]) => text.includes('ß'))

  assert.deepStrictEqual(withEszett, [])
})

test('German addresses the reader with "Sie"', () => {
  const informal = Object.entries(de).filter(([, text]) =>
    /\b(du|dich|dir|dein\w*|euch|euer|eure\w*|lass uns)\b/i.test(text)
  )

  assert.deepStrictEqual(informal, [])
})

test('language paths', () => {
  assert.strictEqual(languageOfPath('/de/about/'), 'de')
  assert.strictEqual(languageOfPath('/design/'), 'en')
  assert.strictEqual(stripLanguage('/de/about/'), '/about/')
  assert.strictEqual(stripLanguage('/de/'), '/')
  assert.strictEqual(stripLanguage('/about/'), '/about/')
  assert.strictEqual(localizePath('/about/', 'de'), '/de/about/')
  assert.strictEqual(localizePath('/', 'de'), '/de/')
  assert.strictEqual(localizePath('/about/', 'en'), '/about/')
  // Greek was removed, so /el/ is no language prefix any more
  assert.strictEqual(languageOfPath('/el/'), 'en')
  assert.strictEqual(languageOfPath('/elements/'), 'en')
})

test('the language switch goes en -> de -> en', () => {
  assert.strictEqual(nextLanguage('en'), 'de')
  assert.strictEqual(nextLanguage('de'), 'en')
})
