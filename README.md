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
| `npm run check:public` | Checks committed files and `public/` for banned terms |
| `npm test` | Runs the tests of the guard |

## Note on `sharp`

Gatsby uses the image library `sharp`. If a global `libvips` is installed
(for example with Homebrew), `sharp` tries to compile against it, and the
install fails. `npm run setup` sets `SHARP_IGNORE_GLOBAL_LIBVIPS=1`, so `sharp`
uses its own prebuilt files. A plain `npm install` works on machines without a
global `libvips`, for example on Netlify.

## Public-content guard

The repo is public. A guard stops private terms from reaching it. It needs a
private word list that is not in the repo, so it only works on the owner's
machine. Git hooks run it on every commit, and `gatsby build` runs it on the
build output. On Netlify it is skipped. On another machine, set
`CHECK_PUBLIC_SKIP=1` to build or commit without it. Details:
`docs/adr/0003-public-content-guard.md`.

## Deploy

Netlify builds and deploys every push to `master`.
