import React, { Fragment, useCallback, useState, useRef } from 'react'
import { StaticQuery, graphql } from 'gatsby'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'

import { ProjectPreview } from '../components/molecules'
import { Logo } from '../components/atoms'
import CellularLogo from '../assets/images/cellular_logo.png'
import { projects as newProjects } from '../content/projects'
import site from '../content/site'

import { useUI } from '../hooks'

import * as styles from './projects.module.css'

const ProjectsOverviewPage = ({ projects }) => {
  const { t } = useTranslation()
  const {
    language: { language },
    theme: { theme },
  } = useUI()
  // A text is either one string for all languages or one string per language
  const text = value => (typeof value === 'string' ? value : value[language])
  const delay = i => ({ animationDelay: (i * 6) / 100 + 's' })

  // The older clients come from gatsby-config.js: their name is also the key
  // of the logo. The clients of the new project pages come from
  // src/content/projects.js. A client that is in both lists appears once.
  const logos = [
    ...projects.map(client => ({ client, name: client })),
    ...newProjects
      .filter(({ logo }) => logo && !projects.includes(logo.name))
      .map(({ logo }) => logo),
  ].sort((a, b) => (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1))
  // A project without a logo appears as text, after the logos
  const names = newProjects
    .filter(({ logo }) => !logo)
    .map(({ id }) => site.work.projects.find(item => item.id === id).name)

  return (
    <main className={styles.logosArea}>
      <h1 className="visually-hidden">{t('PAGE_TITLE_ALL')}</h1>
      {logos.map(({ client, name }, i) => {
        const logoClass = cx(styles.logo, styles[theme], styles['style' + name])
        const Comp = name === 'Cellular' ? 'img' : Logo

        return (
          <Comp
            alt={t('LABEL_LOGO_OF', {
              client,
              interpolation: { escapeValue: false },
            })}
            className={logoClass}
            key={name}
            name={name}
            src={CellularLogo}
            style={delay(i)}
            title={client}
          />
        )
      })}
      {names.map((name, i) => (
        <p
          className={cx(styles.logo, styles.name, styles[theme])}
          key={text(name)}
          style={delay(logos.length + i)}
        >
          {text(name)}
        </p>
      ))}
      <h2 className={cx(styles.contact, styles[theme])}>
        {t('ALL_PROJECTS_CONTACT')}
        <br />
        <a
          className={styles.link}
          href={`mailto:vchatzipan@gmail.com?${t('LABEL_EMAIL_SUBJECT')}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t('ALL_PROJECTS_GET_IT_TOUCH')}
        </a>
      </h2>
    </main>
  )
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
            otherProjects {
              client
            }
            ownProjects {
              client
            }
          }
        }
      }
    `}
    render={({
      site: {
        siteMetadata: { mainProjects, otherProjects },
      },
    }) => (
      <ProjectsOverviewPage
        projects={[...mainProjects, ...otherProjects].map(
          ({ client }) => client
        )}
        {...props}
      />
    )}
  />
)
