import React, { Component } from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { StaticQuery, graphql } from 'gatsby'
import { I18nextProvider } from 'react-i18next'

import logos from '../../../assets/images/logos.png'
import getI18n from '../../../i18n'
import {
  defaultLanguage,
  languages,
  localizePath,
  stripLanguage,
} from '../../../utils/languages'

import { UIProvider } from '../../../context/UIContext'
import { AppShell } from '../'

import '../../../styles/layout.css'
import '../../../styles/fonts.css'
import '../../../styles/typography.css'
import { isLongPage } from '../../../content/projects'

class Layout extends Component {
  static propTypes = {
    children: PropTypes.node.isRequired,
    data: PropTypes.shape({
      site: PropTypes.shape({
        siteMetadata: PropTypes.shape({
          description: PropTypes.string,
          keywords: PropTypes.string,
        }),
      }),
    }),
  }

  componentDidCatch(error, info) {
    console.log({ error, info })
  }

  render() {
    const {
      children,
      data: {
        site: {
          siteMetadata: {
            description,
            image,
            keywords,
            mainProjects,
            ownProjects,
            siteUrl: url,
            title,
            titleTemplate,
          },
        },
      },
      location,
      pageContext,
    } = this.props

    const language = (pageContext && pageContext.language) || defaultLanguage
    const basePath = stripLanguage(location.pathname)

    const isProjectPage =
      location.pathname.includes('/project') ||
      location.pathname.includes('/about')
    const logoUrl = `${url}${logos}`
    return (
      <I18nextProvider i18n={getI18n(language)}>
        <Helmet
          htmlAttributes={{
            // Some pages are longer than the screen, see layout.css
            class: isLongPage(basePath) ? 'scroll-page' : '',
            lang: language,
          }}
          title={title}
          titleTemplate={titleTemplate}
        >
          {languages.map(lang => (
            <link
              href={`${url}${localizePath(basePath, lang)}`}
              hrefLang={lang}
              key={lang}
              rel="alternate"
            />
          ))}
          <link
            href={`${url}${localizePath(basePath, defaultLanguage)}`}
            hrefLang="x-default"
            rel="alternate"
          />
          <meta name="description" content={description} />
          <meta name="og:description" content={description} />
          <meta name="keywords" content={keywords} />
          <meta property="og:url" content={url} />
          <meta property="og:title" content={title} />
          <meta property="og:image" content={logoUrl} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={logoUrl} />
        </Helmet>
        <UIProvider language={language} location={location}>
          <AppShell
            isProjectPage={isProjectPage}
            location={location}
            projects={[...mainProjects, ...ownProjects].map(({ client }) =>
              client.toLowerCase()
            )}
          >
            {children}
          </AppShell>
        </UIProvider>
      </I18nextProvider>
    )
  }
}

export default props => (
  <StaticQuery
    query={graphql`
      query {
        site {
          siteMetadata {
            description
            keywords
            mainProjects {
              client
            }
            ownProjects {
              client
            }
            siteUrl
            title
            titleTemplate
            twitterUsername
            image
          }
        }
      }
    `}
    render={data => <Layout data={data} {...props} />}
  />
)
