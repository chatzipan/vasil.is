import React, { Component } from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { StaticQuery, graphql } from 'gatsby'
import { I18nextProvider } from 'react-i18next'

import getI18n from '../../../i18n'
import { defaultLanguage, stripLanguage } from '../../../utils/languages'

import { UIProvider } from '../../../context/UIContext'
import { AppShell } from '../'
import Seo from './Seo'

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
          siteUrl: PropTypes.string,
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
          siteMetadata: { mainProjects, ownProjects, siteUrl },
        },
      },
      location,
      pageContext,
    } = this.props

    const language = (pageContext && pageContext.language) || defaultLanguage
    const basePath = stripLanguage(location.pathname)
    // The "page not found" page is shown at any unknown address
    const seoPath = pageContext && pageContext.notFound ? '/404/' : basePath

    const isProjectPage =
      location.pathname.includes('/project') ||
      location.pathname.includes('/about')
    return (
      <I18nextProvider i18n={getI18n(language)}>
        <Helmet
          htmlAttributes={{
            // Some pages are longer than the screen, see layout.css
            class: isLongPage(basePath) ? 'scroll-page' : '',
            lang: language,
          }}
        />
        <Seo basePath={seoPath} language={language} siteUrl={siteUrl} />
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
            mainProjects {
              client
            }
            ownProjects {
              client
            }
            siteUrl
          }
        }
      }
    `}
    render={data => <Layout data={data} {...props} />}
  />
)
