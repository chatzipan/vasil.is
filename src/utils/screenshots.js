/*
 * The screenshots of the project pages. Each one exists as two small WebP
 * files (640 and 1280 pixels wide) in src/assets/images/web/. The browser
 * takes the one that fits its screen. scripts/make-web-images.js writes the
 * files and sizes.json.
 */
import sizes from '../assets/images/web/sizes.json'

// All files of the folder, by name. A webpack feature.
const files = require.context('../assets/images/web', false, /\.webp$/)
const urlOf = file => {
  const loaded = files(file)

  return loaded.default || loaded
}

// 'xing_desktop' -> what an <img> needs to show that screenshot
export const screenshot = name => ({
  height: sizes[name].height,
  src: urlOf(`./${name}-1280.webp`),
  srcSet: `${urlOf(`./${name}-640.webp`)} 640w, ${urlOf(
    `./${name}-1280.webp`
  )} 1280w`,
  width: sizes[name].width,
})
