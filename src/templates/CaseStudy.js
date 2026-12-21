import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'

import { Logo } from '../components/atoms'
import { projects } from '../content/projects'
import site from '../content/site'
import { useUI } from '../hooks'

import { screenshot } from '../utils/screenshots'

import ProjectContent from './ProjectContent'

import * as styles from '../styles/page.module.css'

// Only files that Vasilis supplied. A page without an entry shows none.
// The names of the screenshots, see src/utils/screenshots.js
const screenshots = {
  'engel-voelkers': ['engel_voelkers_desktop'],
  happyhotel: ['happyhotel_desktop'],
  sanitas: ['sanitas_desktop'],
  'stadt-zuerich': ['stadt_zuerich_desktop'],
  'stealth-ai': ['stealth_ai_desktop'],
}

/*
 * The page of one of the new projects. Like the older project pages it has a
 * panel in the colours of the client next to the content, with the logo of
 * the client, and the same content column (ProjectContent). A project
 * without a logo shows its name as text. The texts come from
 * src/content/projects.js, the name and the summary from src/content/site.js.
 */
const CaseStudy = ({ id }) => {
  const {
    language: { language },
    theme: { theme },
  } = useUI()
  const { t } = useTranslation()
  // A text is either one string for all languages or one string per language
  const text = value => (typeof value === 'string' ? value : value[language])
  const project = projects.find(item => item.id === id)
  const card = site.work.projects.find(item => item.id === id)

  const gradient = `radial-gradient(circle at top, ${project.brand.gradient.join(
    ', '
  )})`
  const labelStyle = { color: project.brand.label }
  const name = text(card.name)
  const { logo } = project
  // The logo already says the name, except when the project has its own name
  const logoSaysName = logo && logo.client === name

  return (
    <main className={cx(styles.caseStudy, styles[theme])}>
      <header className={styles.panel} style={{ backgroundImage: gradient }}>
        {logo ? (
          <div className={styles.panelBrand}>
            <Logo
              aria-hidden="true"
              className={cx(styles.panelLogo, styles['logo' + logo.name])}
              name={logo.name}
            />
            <h1
              className={logoSaysName ? 'visually-hidden' : styles.panelCaption}
            >
              {name}
            </h1>
          </div>
        ) : (
          <h1 className={styles.panelName}>{name}</h1>
        )}
        <dl className={styles.panelList}>
          <dt className={styles.panelLabel} style={labelStyle}>
            {t('PROJECT_PREVIEW_BRANCH')}
          </dt>
          <dd className={styles.panelValue}>{text(project.sector)}</dd>
          <dt className={styles.panelLabel} style={labelStyle}>
            {t('PROJECT_PREVIEW_POSITION')}
          </dt>
          <dd className={styles.panelValue}>{project.role}</dd>
          <dt className={styles.panelLabel} style={labelStyle}>
            {t('PROJECT_PREVIEW_STACK')}
          </dt>
          <dd className={styles.panelValue}>
            {card.stack.map(text).join(', ')}
          </dd>
        </dl>
      </header>

      <ProjectContent
        content={project}
        name={name}
        screenshots={(screenshots[id] || []).map(screenshot)}
        summary={card.summary}
      />
    </main>
  )
}

CaseStudy.propTypes = {
  id: PropTypes.string.isRequired,
}

export default CaseStudy
