const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const { languages, localizePath } = require('./src/utils/languages')

// Every page exists once per language: /about/ and /de/about/
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, deletePage } = actions

  if (page.context.language || page.context.notFound) {
    return
  }

  // The "page not found" page exists once. Netlify shows it for every
  // unknown address, so the page cannot know itself by its address.
  if (/^\/(dev-)?404/.test(page.path)) {
    deletePage(page)
    createPage({ ...page, context: { ...page.context, notFound: true } })

    return
  }

  deletePage(page)
  languages.forEach(language =>
    createPage({
      ...page,
      context: { ...page.context, language },
      path: localizePath(page.path, language),
    })
  )
}

exports.onPostBuild = ({ reporter }) => {
  console.log('Copying locales')
  fs.cpSync(
    path.join(__dirname, '/src/locales'),
    path.join(__dirname, '/public/locales'),
    { recursive: true }
  )

  // Public-content guard: the build fails if a banned term is in public/
  const guard = spawnSync(
    process.execPath,
    [path.join(__dirname, 'scripts/check-public.js'), '--build'],
    { stdio: 'inherit' }
  )

  if (guard.status !== 0) {
    reporter.panic('check:public failed for the build output, see above.')
  }
}
