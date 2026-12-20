/*
 * Languages and their URLs. English lives at the root, the other languages
 * under their own prefix: /de/ and /el/.
 * CommonJS, because gatsby-node.js uses it too.
 */
const defaultLanguage = 'en'
const languages = ['en', 'de', 'el']

// '/de/about/' -> 'de', '/about/' -> 'en'
const languageOfPath = pathname =>
  languages.find(
    language =>
      language !== defaultLanguage &&
      (pathname === `/${language}` || pathname.startsWith(`/${language}/`))
  ) || defaultLanguage

// '/de/about/' -> '/about/'
const stripLanguage = pathname => {
  const language = languageOfPath(pathname)

  return language === defaultLanguage
    ? pathname
    : pathname.slice(language.length + 1) || '/'
}

// ('/about/', 'de') -> '/de/about/'
const localizePath = (path, language) =>
  language === defaultLanguage ? path : `/${language}${path}`

// The language switch goes through the languages in this order
const nextLanguage = language =>
  languages[(languages.indexOf(language) + 1) % languages.length]

module.exports = {
  defaultLanguage,
  languageOfPath,
  languages,
  localizePath,
  nextLanguage,
  stripLanguage,
}
