const assert = require('node:assert')
const { test } = require('node:test')

const configFile = require.resolve('../gatsby-config')

// gatsby-config.js reads the environment when it loads
const configWith = netlify => {
  const before = process.env.NETLIFY

  if (netlify) {
    process.env.NETLIFY = 'true'
  } else {
    delete process.env.NETLIFY
  }

  delete require.cache[configFile]

  const config = require(configFile)

  delete require.cache[configFile]

  if (before === undefined) {
    delete process.env.NETLIFY
  } else {
    process.env.NETLIFY = before
  }

  return config
}

// With its cache the adapter puts the pages of the last build back, and a
// change in a CSS file does not reach the pages. See docs/adr/0013
test('on Netlify the adapter runs without its cache', () => {
  const { adapter } = configWith(true)

  assert.strictEqual(adapter.name, 'gatsby-adapter-netlify')
  assert.strictEqual(typeof adapter.adapt, 'function')
  assert.strictEqual(adapter.cache, undefined)
})

test('on other machines no adapter is set', () => {
  assert.strictEqual(configWith(false).adapter, undefined)
})

test('the build empties the cache first', () => {
  const { scripts } = require('../package.json')

  assert.match(scripts.build, /^gatsby clean && /)
})
