import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import Helmet from 'react-helmet'
import { useTranslation } from 'react-i18next'

import { projects } from '../content/projects'
import site from '../content/site'
import { useUI } from '../hooks'

import ProjectContent from './ProjectContent'

import engelVoelkersDesktop from '../assets/images/engel_voelkers_desktop.jpg'
import happyhotelDesktop from '../assets/images/happyhotel_desktop.png'
import sanitasDesktop from '../assets/images/sanitas_desktop.png'
import stadtZuerichDesktop from '../assets/images/stadt_zuerich_desktop.png'
import stealthAiDesktop from '../assets/images/stealth_ai_desktop.png'

import * as styles from '../styles/page.module.css'

// Only files that Vasilis supplied. A page without an entry shows none.
const screenshots = {
  'engel-voelkers': [engelVoelkersDesktop],
  happyhotel: [happyhotelDesktop],
  sanitas: [sanitasDesktop],
  'stadt-zuerich': [stadtZuerichDesktop],
  'stealth-ai': [stealthAiDesktop],
}

/*
 * The page of one of the new projects. Like the older project pages it has a
 * panel in the colours of the client next to the content, and the same
 * content column (ProjectContent). The texts come from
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

  return (
    <main className={cx(styles.caseStudy, styles[theme])}>
      <Helmet title={text(card.name)} />

      <header className={styles.panel} style={{ backgroundImage: gradient }}>
        <h1 className={styles.panelName}>{text(card.name)}</h1>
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
          <dd className={styles.panelValue}>{card.stack.join(', ')}</dd>
        </dl>
      </header>

      <ProjectContent
        content={project}
        name={text(card.name)}
        screenshots={screenshots[id]}
        summary={card.summary}
      />
    </main>
  )
}

CaseStudy.propTypes = {
  id: PropTypes.string.isRequired,
}

export default CaseStudy
