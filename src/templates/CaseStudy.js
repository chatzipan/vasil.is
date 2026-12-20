import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import Helmet from 'react-helmet'
import { useTranslation } from 'react-i18next'

import { TransitionLink } from '../components/atoms'
import { labels, projects } from '../content/projects'
import site from '../content/site'
import { useUI } from '../hooks'

import * as styles from '../styles/page.module.css'

/*
 * The page of one of the new projects. Like the older project pages it has a
 * panel in the colours of the client next to the content. The texts come from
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

      <div className={cx(styles.home, styles.caseContent, styles[theme])}>
        <p className={styles.projectLead}>{text(card.summary)}</p>

        <section aria-labelledby="task" className={styles.section}>
          <h2 className={styles.title} id="task">
            {text(labels.task)}
          </h2>
          <p className={styles.text}>{text(project.task)}</p>
        </section>

        <section aria-labelledby="built" className={styles.section}>
          <h2 className={styles.title} id="built">
            {text(labels.built)}
          </h2>
          <ul className={styles.list}>
            {project.built.map(item => (
              <li key={item.en}>{text(item)}</li>
            ))}
          </ul>
          {(project.diagrams || []).map(diagram => (
            <figure className={styles.diagram} key={diagram.id}>
              <figcaption className={styles.diagramTitle}>
                {text(diagram.title)}
              </figcaption>
              <ol className={styles.flow}>
                {diagram.steps.map(step => (
                  <Step key={text(step.label)} step={step} text={text} />
                ))}
              </ol>
              {diagram.branches && (
                <>
                  <p className={styles.branchesTitle}>{text(labels.usedBy)}</p>
                  <ul className={styles.branches}>
                    {diagram.branches.map(step => (
                      <Step key={text(step.label)} step={step} text={text} />
                    ))}
                  </ul>
                </>
              )}
            </figure>
          ))}
        </section>

        {project.numbers && (
          <section aria-labelledby="numbers" className={styles.section}>
            <h2 className={styles.title} id="numbers">
              {text(labels.numbers)}
            </h2>
            <dl className={styles.numbers}>
              {project.numbers.map(number => (
                <div className={styles.number} key={number.label.en}>
                  <dt className={styles.numberLabel}>{text(number.label)}</dt>
                  <dd className={styles.numberValue}>{text(number.value)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section aria-labelledby="stack" className={styles.section}>
          <h2 className={styles.title} id="stack">
            {text(labels.stack)}
          </h2>
          <ul className={cx(styles.tags, styles.clients)}>
            {project.stack.map(item => (
              <li className={styles.tag} key={item}>
                {item}
              </li>
            ))}
          </ul>
          <p className={styles.back}>
            <TransitionLink className={styles.link} to="/">
              {text(labels.back)}
            </TransitionLink>
          </p>
        </section>
      </div>
    </main>
  )
}

const Step = ({ step, text }) => (
  <li className={styles.step}>
    <div className={styles.stepBox}>
      <span className={styles.stepLabel}>{text(step.label)}</span>
      {step.detail && (
        <span className={styles.stepDetail}>{text(step.detail)}</span>
      )}
    </div>
  </li>
)

Step.propTypes = {
  step: PropTypes.object.isRequired,
  text: PropTypes.func.isRequired,
}

CaseStudy.propTypes = {
  id: PropTypes.string.isRequired,
}

export default CaseStudy
