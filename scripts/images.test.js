const assert = require('node:assert')
const { test } = require('node:test')

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const webDir = path.join(root, 'src/assets/images/web')
const sizes = require('../src/assets/images/web/sizes.json')

// The screenshot names that the two project templates use
const used = ['CaseStudy.js', 'ProjectPage.js'].flatMap(file =>
  fs
    .readFileSync(path.join(root, 'src/templates', file), 'utf8')
    .match(/'[a-z0-9_]+_(desktop|mobile)\d?'/g)
    .map(name => name.slice(1, -1))
)

test('every screenshot of a page exists in both sizes', () => {
  assert.ok(used.length > 0)

  used.forEach(name => {
    assert.ok(sizes[name], name)
    ;[640, 1280].forEach(width => {
      assert.ok(fs.existsSync(path.join(webDir, `${name}-${width}.webp`)), name)
    })
  })
})

test('no screenshot copy is left that no page shows', () => {
  const files = fs.readdirSync(webDir).filter(file => file.endsWith('.webp'))
  const names = [...new Set(files.map(file => file.replace(/-\d+\.webp$/, '')))]

  assert.deepStrictEqual(names.sort(), [...new Set(used)].sort())
})

test('a screenshot copy is small: at most 150 KB', () => {
  fs.readdirSync(webDir)
    .filter(file => file.endsWith('.webp'))
    .forEach(file => {
      const size = fs.statSync(path.join(webDir, file)).size

      assert.ok(size <= 150 * 1024, `${file} has ${Math.round(size / 1024)} KB`)
    })
})
