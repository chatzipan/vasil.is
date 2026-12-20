# 🚀 Personal site of Vasilis Chatzipanagiotis

Built with [Gatsby 5](https://www.gatsbyjs.com/) and React 18.

## Requirements

- Node 24 (see `.nvmrc`). Gatsby 5 supports Node 18 to 25.
- npm

## Commands

| Command | What it does |
| --- | --- |
| `npm run setup` | Installs the dependencies |
| `npm run develop` | Starts the development server on http://localhost:8000 |
| `npm run build` | Builds the static site into `public/` |
| `npm run serve` | Serves the built site on http://localhost:9000 |
| `npm run clean` | Deletes the Gatsby cache and `public/` |
| `npm run lint` | Runs ESLint |

## Note on `sharp`

Gatsby uses the image library `sharp`. If a global `libvips` is installed
(for example with Homebrew), `sharp` tries to compile against it, and the
install fails. `npm run setup` sets `SHARP_IGNORE_GLOBAL_LIBVIPS=1`, so `sharp`
uses its own prebuilt files. A plain `npm install` works on machines without a
global `libvips`, for example on Netlify.

## Deploy

Netlify builds and deploys every push to `master`.
