/*
 * Draws static/og-image.png, the picture that a shared link to the site
 * shows (1200 x 630 pixels). The texts come from src/content/site.js.
 * Run it again when the name, the headline or the intro changes:
 *
 *   node scripts/make-share-image.js
 *
 * It needs ImageMagick (the "magick" command).
 */
const { spawnSync } = require('node:child_process')
const path = require('node:path')

const site = require('../src/content/site')
const { shareImage } = require('../src/content/seo')

const root = path.join(__dirname, '..')
const font = weight =>
  path.join(root, `src/assets/fonts/ibm-plex-mono-v3-latin-${weight}.ttf`)

const pink = '#ff8181'
const left = 90

// Breaks a text into lines of at most `length` characters
const wrap = (text, length) =>
  text.split(' ').reduce(
    (lines, word) => {
      const line = lines[lines.length - 1]

      if (`${line} ${word}`.trim().length > length) {
        return [...lines, word]
      }

      return [...lines.slice(0, -1), `${line} ${word}`.trim()]
    },
    ['']
  )

const write = (weight, size, colour, x, y, text) => [
  '-font',
  font(weight),
  '-pointsize',
  String(size),
  '-fill',
  colour,
  '-annotate',
  `+${x}+${y}`,
  text,
]

const intro = wrap(site.hero.intro.en, 62)

const result = spawnSync(
  'magick',
  [
    '-size',
    `${shareImage.width}x${shareImage.height}`,
    'xc:white',
    '-gravity',
    'NorthWest',
    // The short pink line that the section titles of the site have
    '-fill',
    pink,
    '-draw',
    `rectangle ${left},150 ${left + 64},155`,
    ...write('regular', 66, pink, left - 4, 190, site.person.name.en),
    ...write('regular', 33, '#555555', left, 296, site.hero.headline),
    ...intro.flatMap((line, index) =>
      write('regular', 25, '#8a8a8a', left, 372 + index * 40, line)
    ),
    ...write('700', 26, pink, left, 520, 'vasil.is'),
    '-depth',
    '8',
    '-strip',
    path.join(root, 'static', shareImage.path),
  ],
  { stdio: 'inherit' }
)

process.exit(result.status)
