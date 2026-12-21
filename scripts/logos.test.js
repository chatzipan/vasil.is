const assert = require('node:assert')
const { test } = require('node:test')

const fs = require('node:fs')
const path = require('node:path')

const { projects } = require('../src/content/projects')

const root = path.join(__dirname, '..')
const svgDir = path.join(root, 'src/assets/svgs')
const svgs = fs
  .readdirSync(svgDir)
  .filter(file => file.endsWith('.svg'))
  .map(file => ({
    file,
    text: fs.readFileSync(path.join(svgDir, file), 'utf8'),
  }))

// Logo.js: the key of a logo and the file it comes from
const logoJs = fs.readFileSync(
  path.join(root, 'src/components/atoms/Logo.js'),
  'utf8'
)
const fileOf = Object.fromEntries(
  [...logoJs.matchAll(/^ {2}(\w+): (\w+),$/gm)].map(([, key, variable]) => [
    key,
    logoJs.match(new RegExp(`import ${variable} from '.*/([^/']+)'`))[1],
  ])
)

test('the logo of a project is in Logo.js and its file exists', () => {
  const withLogo = projects.filter(({ logo }) => logo)

  assert.ok(withLogo.length > 0)

  withLogo.forEach(({ id, logo }) => {
    assert.ok(logo.client, id)
    assert.ok(fileOf[logo.name], `${id}: no "${logo.name}" in Logo.js`)
    assert.ok(fs.existsSync(path.join(svgDir, fileOf[logo.name])), id)
  })
})

test('only the client in stealth has no logo', () => {
  const without = projects.filter(({ logo }) => !logo).map(({ id }) => id)

  assert.deepStrictEqual(without, ['stealth-ai'])
  assert.deepStrictEqual(
    svgs.filter(({ file }) => /stealth/i.test(file)),
    []
  )
})

test('a logo file has a title, loads nothing and runs nothing', () => {
  svgs
    .filter(({ file }) => Object.values(fileOf).includes(file))
    .forEach(({ file, text }) => {
      assert.match(text, /<title>[^<]+<\/title>/, file)
      assert.doesNotMatch(text, /<script|<foreignObject|<image|<!ENTITY/i, file)
      assert.doesNotMatch(text, /\son[a-z]+\s*=/i, file)
      assert.doesNotMatch(text, /href\s*=\s*["'](?!#)/i, file)
      assert.doesNotMatch(text, /url\(\s*["']?(?!#)/i, file)
    })
})

// All logos are in one page. An id that is in two files points to the wrong
// shape in one of them.
test('an id that a logo file points to is in that file only', () => {
  svgs.forEach(({ file, text }) => {
    const pointedTo = [
      ...text.matchAll(/url\(#([^)]+)\)/g),
      ...text.matchAll(/href=["']#([^"']+)["']/g),
    ].map(([, id]) => id)

    pointedTo.forEach(id => {
      const others = svgs
        .filter(other => other.file !== file)
        .filter(other => new RegExp(`\\bid=["']${id}["']`).test(other.text))
        .map(other => other.file)

      assert.deepStrictEqual(others, [], `${file}: #${id}`)
    })
  })
})
