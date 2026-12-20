const assert = require('node:assert')
const { test } = require('node:test')

const { findMatches, parseTerms, termsFor } = require('./check-public')

const terms = parseTerms(
  [
    '# a comment',
    '',
    'Acme Robotics',
    'phone: 791234567',
    '[content]',
    'robot arm',
  ].join('\n')
)

test('reads terms and skips comments and empty lines', () => {
  assert.strictEqual(terms.length, 3)
  assert.strictEqual(terms[0].line, 3)
})

test('finds a term in any letter case and reports its line', () => {
  const matches = findMatches(
    'first line\nwe built it for ACME robotics',
    terms
  )

  assert.strictEqual(matches.length, 1)
  assert.strictEqual(matches[0].lineNumber, 2)
})

test('finds a phone number written with spaces, dashes or a prefix', () => {
  assert.strictEqual(findMatches('+41 79 123 45 67', terms).length, 1)
  assert.strictEqual(findMatches('079-123-45-67', terms).length, 1)
  assert.strictEqual(findMatches('(79) 1234567', terms).length, 1)
})

test('passes clean text', () => {
  assert.strictEqual(
    findMatches('nothing to see, call 791 000 000', terms).length,
    0
  )
})

test('never puts the full term into its label', () => {
  assert.ok(!terms[0].label.includes('Acme Robotics'))
})

test("checks everyday words only in the site's own files", () => {
  const labels = file => termsFor(file, terms).map(term => term.scope)

  assert.deepStrictEqual(labels('src/pages/index.js'), [
    'everywhere',
    'everywhere',
    'content',
  ])
  assert.deepStrictEqual(labels('public/index.html').length, 3)
  assert.deepStrictEqual(labels('public/app-123.js'), [
    'everywhere',
    'everywhere',
  ])
  assert.deepStrictEqual(labels('package-lock.json').length, 2)
})
