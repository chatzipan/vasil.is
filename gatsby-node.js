const fs = require('fs')
const path = require('path')

exports.onPostBuild = () => {
  console.log('Copying locales')
  fs.cpSync(
    path.join(__dirname, '/src/locales'),
    path.join(__dirname, '/public/locales'),
    { recursive: true }
  )
}
