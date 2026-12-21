import React from 'react'
import cx from 'classnames'
import { Link } from 'gatsby'

import { notFound } from '../content/seo'
import { useUI } from '../hooks'
import { languages, localizePath } from '../utils/languages'

import * as styles from './about.module.css'

/*
 * The "page not found" page. Netlify shows it for every address that does
 * not exist. It exists once, with the text in both languages, because an
 * unknown address does not tell which language the visitor reads.
 */
const NotFoundPage = () => {
  const {
    theme: { theme },
  } = useUI()
  const textClasses = cx(styles.text, styles[theme])

  return (
    <main className={styles.logosArea}>
      <h1 className={textClasses}>{notFound.en.title}</h1>
      {languages.map(language => (
        <p className={textClasses} key={language} lang={language}>
          {notFound[language].text}{' '}
          <Link className={textClasses} to={localizePath('/', language)}>
            {notFound[language].home}
          </Link>
        </p>
      ))}
    </main>
  )
}

export default NotFoundPage
