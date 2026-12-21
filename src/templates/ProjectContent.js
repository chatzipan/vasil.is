import React from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'

import { TransitionLink } from '../components/atoms'
import { labels } from '../content/projects'
import { useUI } from '../hooks'

import * as styles from '../styles/page.module.css'

// How wide a screenshot is on the screen: most of a phone, half of a desktop
const shotSizes = '(max-width: 768px) 82vw, 46vw'

/*
 * The content column of a project page. The older and the new project pages
 * both use it, so they show the same parts in the same order: summary, first
 * screenshot, task, what was built, second screenshot, numbers, stack.
 * A page without screenshots, diagrams or numbers leaves these parts out.
 */
const ProjectContent = ({
  content,
  name,
  screenshots,
  summary,
  url,
  visit,
}) => {
  const {
    language: { language },
    theme: { theme },
  } = useUI()
  // A text is either one string for all languages or one string per language
  const text = value => (typeof value === 'string' ? value : value[language])
  const [first, second] = screenshots || []
  const alt = index => `${text(labels.screenshot)} ${index}: ${name}`

  return (
    <div className={cx(styles.home, styles.caseContent, styles[theme])}>
      <p className={styles.projectLead}>{text(summary)}</p>

      {first && (
        <div className={styles.shot}>
          {/* The first screenshot is the largest thing on the first screen */}
          <img
            alt={alt(1)}
            className={styles.shotImg}
            decoding="async"
            fetchpriority="high"
            sizes={shotSizes}
            {...first}
          />
        </div>
      )}

      <section aria-labelledby="task" className={styles.section}>
        <h2 className={styles.title} id="task">
          {text(labels.task)}
        </h2>
        <p className={styles.text}>{text(content.task)}</p>
      </section>

      <section aria-labelledby="built" className={styles.section}>
        <h2 className={styles.title} id="built">
          {text(labels.built)}
        </h2>
        <ul className={styles.list}>
          {content.built.map(item => (
            <li key={item.en}>{text(item)}</li>
          ))}
        </ul>
        {(content.diagrams || []).map(diagram => (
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
        {second && (
          <div className={cx(styles.shot, styles.shotSecond)}>
            <img
              alt={alt(2)}
              className={styles.shotImg}
              decoding="async"
              loading="lazy"
              sizes={shotSizes}
              {...second}
            />
          </div>
        )}
      </section>

      {content.numbers && (
        <section aria-labelledby="numbers" className={styles.section}>
          <h2 className={styles.title} id="numbers">
            {text(labels.numbers)}
          </h2>
          <dl className={styles.numbers}>
            {content.numbers.map(number => (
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
          {content.stack.map(item => (
            <li className={styles.tag} key={text(item)}>
              {text(item)}
            </li>
          ))}
        </ul>
        <p className={styles.back}>
          {url && (
            <a
              className={styles.link}
              href={url}
              rel="noopener noreferrer"
              target="_blank"
            >
              {visit}
            </a>
          )}
          <TransitionLink className={styles.link} to="/">
            {text(labels.back)}
          </TransitionLink>
        </p>
      </section>
    </div>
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

ProjectContent.propTypes = {
  content: PropTypes.object.isRequired,
  name: PropTypes.string.isRequired,
  screenshots: PropTypes.arrayOf(
    PropTypes.shape({
      height: PropTypes.number,
      src: PropTypes.string,
      srcSet: PropTypes.string,
      width: PropTypes.number,
    })
  ),
  summary: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
  url: PropTypes.string,
  visit: PropTypes.string,
}

export default ProjectContent
