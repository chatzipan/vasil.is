import React from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'

import {
  alternates,
  locales,
  pageMeta,
  pageUrl,
  personJsonLd,
  shareImage,
} from '../../../content/seo'
import site from '../../../content/site'
import { languages } from '../../../utils/languages'

/*
 * The tags in the <head> of a page that search engines and link previews
 * read. Every page gets them from here, so no page sets its own title.
 * The texts are in src/content/seo.js.
 */
const Seo = ({ basePath, language, siteUrl }) => {
  const { description, title } = pageMeta(basePath, language)
  const url = pageUrl(siteUrl, basePath, language)
  const image = `${siteUrl}${shareImage.path}`
  const imageAlt = `${site.person.name.en} · ${site.hero.headline}`
  const isHome = basePath === '/'
  // "<" is escaped, so no text can end the script tag
  const jsonLd = JSON.stringify(personJsonLd(siteUrl, language)).replace(
    /</g,
    '\\u003c'
  )

  return (
    <Helmet title={title}>
      <link href={url} rel="canonical" />
      {alternates(siteUrl, basePath).map(({ lang, url: href }) => (
        <link href={href} hrefLang={lang} key={lang} rel="alternate" />
      ))}
      <meta content={description} name="description" />

      <meta content="website" property="og:type" />
      <meta content={site.person.name.en} property="og:site_name" />
      <meta content={url} property="og:url" />
      <meta content={title} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={locales[language]} property="og:locale" />
      {languages
        .filter(other => other !== language)
        .map(other => (
          <meta
            content={locales[other]}
            key={other}
            property="og:locale:alternate"
          />
        ))}
      <meta content={image} property="og:image" />
      <meta content={String(shareImage.width)} property="og:image:width" />
      <meta content={String(shareImage.height)} property="og:image:height" />
      <meta content={imageAlt} property="og:image:alt" />

      <meta content="summary_large_image" name="twitter:card" />
      <meta content={title} name="twitter:title" />
      <meta content={description} name="twitter:description" />
      <meta content={image} name="twitter:image" />
      <meta content={imageAlt} name="twitter:image:alt" />

      {isHome && <script type="application/ld+json">{jsonLd}</script>}
    </Helmet>
  )
}

Seo.propTypes = {
  basePath: PropTypes.string.isRequired,
  language: PropTypes.string.isRequired,
  siteUrl: PropTypes.string.isRequired,
}

export default Seo
