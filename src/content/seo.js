/*
 * What search engines and link previews get from each page: the title, the
 * description, the addresses of the page in every language and the
 * structured data. The texts come from site.js and projects.js, so a page
 * and its description cannot say different things.
 *
 * CommonJS, so the tests in scripts/ and gatsby-config.js can read it too.
 */
const { olderProjects, projectIds } = require('./projects')
const site = require('./site')
const {
  defaultLanguage,
  languages,
  localizePath,
} = require('../utils/languages')

// The picture that a shared link shows. The file is static/og-image.png.
const shareImage = { height: 630, path: '/og-image.png', width: 1200 }

// The Open Graph name of each language. German is Swiss German.
const locales = { de: 'de_CH', en: 'en_GB' }

// The only text here that no page shows
const allProjectsDescription = {
  en: 'Clients and projects of Vasilis Chatzipanagiotis.',
  de: 'Kunden und Projekte von Vasilis Chatzipanagiotis.',
}

// The "page not found" page shows both languages, because an unknown
// address does not tell which language the visitor reads
const notFound = {
  en: {
    home: 'Go to the start page',
    text: 'This page does not exist, or it has moved.',
    title: 'Page not found',
  },
  de: {
    home: 'Zur Startseite',
    text: 'Diese Seite gibt es nicht, oder sie ist umgezogen.',
    title: 'Seite nicht gefunden',
  },
}

// '/404', '/404/' and '/404.html'
const isNotFound = path => /^\/404(\.html)?\/?$/.test(path)

// The languages of the "About" section, as language codes
const spokenLanguages = ['de', 'en', 'el', 'it']

// A text is either one string for all languages or one string per language
const text = (value, language) =>
  typeof value === 'string' ? value : value[language]

// '/about' and '/about/' -> '/about/'
const withSlash = path => (path.endsWith('/') ? path : `${path}/`)

// Search engines show about 160 characters of a description
const descriptionLength = 180

/*
 * A text that fits into a description. A longer text ends after its last
 * full sentence that fits. If that would drop more than a third of the
 * space, it ends after a word, with "…".
 */
const fit = value => {
  if (value.length <= descriptionLength) {
    return value
  }

  const cut = value.slice(0, descriptionLength)
  const sentenceEnd = cut.lastIndexOf('. ')

  return sentenceEnd > descriptionLength * 0.66
    ? cut.slice(0, sentenceEnd + 1)
    : `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,:;]$/, '')} …`
}

// The name and the summary of a project page, or nothing for another page
const projectOfPath = basePath => {
  const [, id] = withSlash(basePath).match(/^\/projects\/([^/]+)\/$/) || []
  const card = site.work.projects.find(project => project.id === id)
  const older = site.work.more.pages.find(page => page.id === id)

  if (card && projectIds.includes(id)) {
    return { name: card.name, summary: card.summary }
  }

  return older && { name: older.name, summary: olderProjects[id].summary }
}

// The title and the description of a page. basePath has no language prefix.
const pageMeta = (basePath, language) => {
  const path = withSlash(basePath)
  const person = site.person.name
  const home = {
    description: fit(
      `${site.hero.headline}. ${text(site.hero.intro, language)}`
    ),
    title: `${person} · ${site.hero.headline}`,
  }
  const project = projectOfPath(path)

  if (project) {
    const name = text(project.name, language)

    return {
      description: fit(`${name}: ${text(project.summary, language)}`),
      title: `${name} · ${person}`,
    }
  }

  if (path === '/about/') {
    return {
      description: fit(text(site.about.paragraphs[0], language)),
      title: `${text(site.about.title, language)} · ${person}`,
    }
  }

  if (isNotFound(path)) {
    return {
      description: `${notFound.en.text} ${notFound.de.text}`,
      title: `${notFound.en.title} · ${person}`,
    }
  }

  if (path === '/projects/') {
    return {
      description: text(allProjectsDescription, language),
      title: `${text(site.work.more.all, language)} · ${person}`,
    }
  }

  return home
}

// The full address of a page in one language
const pageUrl = (siteUrl, basePath, language) =>
  `${siteUrl}${localizePath(withSlash(basePath), language)}`

// The same page in every language, plus the default for all other languages
const alternates = (siteUrl, basePath) => [
  ...languages.map(language => ({
    lang: language,
    url: pageUrl(siteUrl, basePath, language),
  })),
  { lang: 'x-default', url: pageUrl(siteUrl, basePath, defaultLanguage) },
]

/*
 * Structured data (JSON-LD) for the home page: who the site is about.
 * It has no phone number, no postal address, no email address and no
 * employer.
 */
const personJsonLd = (siteUrl, language) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': `${siteUrl}/#website`,
      '@type': 'WebSite',
      inLanguage: languages,
      name: site.person.name,
      url: `${siteUrl}/`,
    },
    {
      '@id': `${siteUrl}/#person`,
      '@type': 'Person',
      description: text(site.hero.intro, language),
      jobTitle: site.hero.headline,
      knowsAbout: site.stack.groups.flatMap(group =>
        group.items.map(item => text(item, 'en'))
      ),
      knowsLanguage: spokenLanguages,
      name: site.person.name,
      sameAs: site.person.links.map(link => link.url),
      url: `${siteUrl}/`,
    },
  ],
})

module.exports = {
  alternates,
  descriptionLength,
  isNotFound,
  locales,
  notFound,
  pageMeta,
  pageUrl,
  personJsonLd,
  shareImage,
}
