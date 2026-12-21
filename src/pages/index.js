import React from 'react'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'

import { TransitionLink } from '../components/atoms'
import { projectIds } from '../content/projects'
import site from '../content/site'
import { useUI } from '../hooks'

import * as styles from '../styles/page.module.css'

const { about, clients, contact, hero, howIWork, person, stack, work } = site

const HomePage = () => {
  const {
    language: { language },
    theme: { theme },
  } = useUI()
  const { t } = useTranslation()
  // A text is either one string for all languages or one string per language
  const text = value => (typeof value === 'string' ? value : value[language])
  const requestCvUrl = `mailto:${person.email}?subject=${encodeURIComponent(
    text(hero.requestCv.subject)
  )}&body=${encodeURIComponent(text(hero.requestCv.body))}`

  // The arrow is a normal link to the section. With JavaScript the page
  // glides there, unless the visitor asked for less motion.
  const scrollToWork = event => {
    const target = document.getElementById('work')
    const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches

    if (!target || lessMotion) {
      return
    }

    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className={cx(styles.home, styles[theme])}>
      <section className={styles.hero}>
        <h1 className={styles.intro}>
          <span className={styles.hi}>{text(hero.greeting)}</span>{' '}
          <span className={styles.name}>{person.name}</span>
        </h1>
        <p className={styles.headline}>{hero.headline}</p>
        <p className={styles.lead}>{text(hero.intro)}</p>
        <p className={styles.actions}>
          <a className={styles.button} href={requestCvUrl}>
            {text(hero.requestCv.label)}
          </a>
        </p>
        <a
          aria-label={text(hero.scrollHint)}
          className={styles.scrollHint}
          href="#work"
          onClick={scrollToWork}
        >
          <span aria-hidden="true" className={styles.scrollArrow} />
        </a>
      </section>

      <section aria-labelledby="work" className={styles.section}>
        <h2 className={styles.title} id="work">
          {text(work.title)}
        </h2>
        {work.themes.map(workTheme => (
          <div className={styles.group} key={workTheme.id}>
            <h3 className={styles.groupTitle}>{text(workTheme.title)}</h3>
            <ul className={styles.cards}>
              {work.projects
                .filter(project => project.theme === workTheme.id)
                .map(project => (
                  <li className={styles.card} key={project.id}>
                    <h4 className={styles.cardTitle}>
                      {projectIds.includes(project.id) ? (
                        <TransitionLink
                          className={styles.cardLink}
                          to={`/projects/${project.id}`}
                        >
                          {text(project.name)}
                        </TransitionLink>
                      ) : (
                        text(project.name)
                      )}
                    </h4>
                    <p className={styles.cardText}>{text(project.summary)}</p>
                    <ul
                      aria-label={t('PROJECT_PREVIEW_STACK')}
                      className={styles.tags}
                    >
                      {project.stack.map(item => (
                        <li className={styles.tag} key={text(item)}>
                          {text(item)}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>{text(work.more.title)}</h3>
          <ul className={styles.pages}>
            {work.more.pages.map(page => (
              <li key={page.id}>
                <TransitionLink
                  className={styles.link}
                  to={`/projects/${page.id}`}
                >
                  {page.name}
                </TransitionLink>
              </li>
            ))}
            <li>
              <TransitionLink className={styles.link} to="/projects">
                {text(work.more.all)}
              </TransitionLink>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-i-work" className={styles.section}>
        <h2 className={styles.title} id="how-i-work">
          {text(howIWork.title)}
        </h2>
        <p className={styles.text}>{text(howIWork.intro)}</p>
        <ul className={styles.tags}>
          {howIWork.practices.map(practice => (
            <li className={styles.tag} key={practice.en}>
              {text(practice)}
            </li>
          ))}
        </ul>
        <p className={cx(styles.text, styles.outcome)}>
          {text(howIWork.outcome)}
        </p>
      </section>

      <section aria-labelledby="stack" className={styles.section}>
        <h2 className={styles.title} id="stack">
          {text(stack.title)}
        </h2>
        <div className={styles.cards}>
          {stack.groups.map(group => (
            <div className={styles.card} key={group.title.en}>
              <h3 className={styles.cardTitle}>{text(group.title)}</h3>
              <ul className={styles.tags}>
                {group.items.map(item => (
                  <li className={styles.tag} key={text(item)}>
                    {text(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="clients" className={styles.section}>
        <h2 className={styles.title} id="clients">
          {text(clients.title)}
        </h2>
        <ul className={cx(styles.tags, styles.clients)}>
          {clients.names.map(name => (
            <li className={styles.tag} key={name}>
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about" className={styles.section}>
        <h2 className={styles.title} id="about">
          {text(about.title)}
        </h2>
        {about.paragraphs.map(paragraph => (
          <p className={styles.text} key={paragraph.en}>
            {text(paragraph)}
          </p>
        ))}
      </section>

      <section aria-labelledby="contact" className={styles.section}>
        <h2 className={styles.title} id="contact">
          {text(contact.title)}
        </h2>
        <p className={styles.text}>{text(contact.text)}</p>
        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={`mailto:${person.email}`}>
              {person.email}
            </a>
          </li>
          {person.links.map(link => (
            <li key={link.id}>
              <a
                className={styles.link}
                href={link.url}
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default HomePage
