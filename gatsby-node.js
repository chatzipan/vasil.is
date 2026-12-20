const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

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
