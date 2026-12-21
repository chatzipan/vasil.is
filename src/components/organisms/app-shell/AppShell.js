import React, { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { TransitionLink } from '../../atoms'

import { SocialSideBar, ThemeSideBar } from '../../molecules'
import detectTabbing from '../../../utils/accessibity'
import { usePrevious, useUI } from '../../../hooks'
import { stripLanguage } from '../../../utils/languages'
import { isLongPage, projects as newProjects } from '../../../content/projects'
import site from '../../../content/site'

import * as styles from './AppShell.module.css'

if (typeof window !== 'undefined') {
  detectTabbing()
}

const AppShell = ({ children, isProjectPage, location, projects }) => {
  const {
    language: { language },
    theme: { theme },
  } = useUI()
  const previousPathname = usePrevious(location.pathname)
  const basePath = stripLanguage(location.pathname)
  const isAboutPage = ['/about/', '/about'].includes(basePath)
  const isProjects = ['/projects/', '/projects'].includes(basePath)
  const isHome = basePath === '/'
  const isLong = isLongPage(basePath)
  // The menu lists the old and the new project pages, sorted by name
  const menuItems = [
    ...projects.map(id => ({ id, name: id === 'oasa' ? 'Oasa.Live' : id })),
    ...newProjects.map(({ id, menuName }) => {
      const name = menuName || site.work.projects.find(p => p.id === id).name

      return { id, name: typeof name === 'string' ? name : name[language] }
    }),
  ].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
  const [isNavOpen, setIsNavOpen] = useState(false)
  const classes = cx(styles.app, styles[theme], {
    [styles.isProjectPage]: isProjectPage && !isAboutPage && !isProjects,
    [styles.navOpen]: isNavOpen,
    [styles.scroll]: isLong,
  })
  const menuClasses = cx(styles.menu, styles[theme], {
    [styles.navOpen]: isNavOpen,
  })

  const toggleNav = useCallback(() => {
    // The menu is at the top of the page. A long page scrolls up to show it.
    if (!isNavOpen && isLong) {
      window.scrollTo(0, 0)
    }

    setIsNavOpen(!isNavOpen)
  }, [isLong, isNavOpen])

  // The page itself gets the background of the theme, see layout.css
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // The menu closes when the visitor goes to another page
  useEffect(() => {
    if (!(isProjectPage || isHome) || previousPathname !== location.pathname) {
      setIsNavOpen(false)
    }
  }, [isHome, isProjectPage, previousPathname, location.pathname])

  return (
    <div className={classes}>
      <nav className={menuClasses}>
        <ul className={styles.projectList}>
          {menuItems.map(({ id, name }) => (
            <li key={id}>
              <TransitionLink
                className={styles.item}
                tabIndex={isNavOpen ? '0' : '-1'}
                to={`/projects/${id}`}
              >
                {name}
              </TransitionLink>
            </li>
          ))}
          <li>
            <TransitionLink
              className={styles.item}
              tabIndex={isNavOpen ? '0' : '-1'}
              to="/projects"
            >
              {site.work.more.all[language]}
            </TransitionLink>
          </li>
        </ul>
      </nav>
      <ThemeSideBar
        isProjectPage={isProjectPage}
        location={location}
        projects={[...projects, ...newProjects.map(({ id }) => id)]}
        toggleNav={toggleNav}
      />
      <div className={styles.page}>{children}</div>
      {(!isProjectPage || isAboutPage || isProjects) && (
        <SocialSideBar pinned={isHome} />
      )}
    </div>
  )
}

AppShell.propTypes = {
  children: PropTypes.node,
  isProjectPage: PropTypes.bool,
}

export default AppShell
