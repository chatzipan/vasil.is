/*
 * Writes the small copies of the screenshots that the project pages show.
 * A source file in src/assets/images/ can have several megabytes. Each copy
 * is a WebP file with a width of 640 or 1280 pixels, in
 * src/assets/images/web/. The browser loads the one that fits its screen.
 * sizes.json holds the width and height of every picture.
 *
 * Run it again when a screenshot is added or changed:
 *
 *   node scripts/make-web-images.js
 *
 * A new screenshot needs a line in `sources` below. The copies are committed.
 */
const fs = require('node:fs')
const path = require('node:path')

const sharp = require('sharp')

const imagesDir = path.join(__dirname, '..', 'src/assets/images')
const webDir = path.join(imagesDir, 'web')
const widths = [640, 1280]

// Only the screenshots that a page shows. See src/utils/screenshots.js.
const sources = [
  'aboutyou_desktop.png',
  'aboutyou_mobile.png',
  'engel_voelkers_desktop.jpg',
  'ergo_desktop.png',
  'happyhotel_desktop.png',
  'oasa_desktop.png',
  'oasa_mobile.png',
  'otto_desktop.png',
  'otto_mobile.png',
  'sanitas_desktop.png',
  'stadt_zuerich_desktop.png',
  'stealth_ai_desktop.png',
  'vw_desktop.png',
  'vw_mobile.png',
  'xing_desktop.png',
  'xing_mobile3.png',
  'zalando_desktop.png',
  'zalando_mobile.png',
]

const run = async () => {
  fs.rmSync(webDir, { force: true, recursive: true })
  fs.mkdirSync(webDir)

  const sizes = {}

  for (const source of sources) {
    const name = path.parse(source).name

    for (const width of widths) {
      // sharp leaves out the metadata of the source file
      const { height } = await sharp(path.join(imagesDir, source))
        .resize({ width })
        .webp({ effort: 6, quality: 82 })
        .toFile(path.join(webDir, `${name}-${width}.webp`))

      sizes[name] = { height, width }
    }
  }

  fs.writeFileSync(
    path.join(webDir, 'sizes.json'),
    `${JSON.stringify(sizes, null, 2)}\n`
  )
  console.log(`${sources.length} screenshots, ${widths.length} sizes each.`)
}

run()
