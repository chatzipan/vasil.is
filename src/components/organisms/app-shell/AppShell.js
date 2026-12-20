import React, { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { TransitionLink } from '../../atoms'

import { SocialSideBar, ThemeSideBar } from '../../molecules'
import detectTabbing from '../../../utils/accessibity'
import { usePrevious, useUI } from '../../../hooks'
import { stripLanguage } from '../../../utils/languages'

import * as styles from './AppShell.module.css'

if (typeof window !== 'undefined') {
  detectTabbing()
}

const AppShell = ({ children, isProjectPage, location, projects }) => {
  const {
    theme: { theme },
  } = useUI()
  const previousPathname = usePrevious(location.pathname)
  const basePath = stripLanguage(location.pathname)
  const isAboutPage = ['/about/', '/about'].includes(basePath)
  const isProjects = ['/projects/', '/projects'].includes(basePath)
  const isHome = basePath === '/'
  const [isNavOpen, setIsNavOpen] = useState(false)
  const classes = cx(styles.app, styles[theme], {
    [styles.isProjectPage]: isProjectPage && !isAboutPage && !isProjects,
    [styles.navOpen]: isNavOpen,
    [styles.scroll]: isHome,
  })
  const menuClasses = cx(styles.menu, styles[theme], {
    [styles.navOpen]: isNavOpen,
  })

  const toggleNav = useCallback(() => {
    setIsNavOpen(!isNavOpen)
  }, [isNavOpen])

  useEffect(() => {
    if (!isProjectPage || previousPathname !== location.pathname) {
      setIsNavOpen(false)
    }
  }, [isProjectPage, previousPathname, location.pathname])

  return (
    <div className={classes}>
      <nav className={menuClasses}>
        <ul className={styles.projectList}>
          {[...projects].sort().map(project => (
            <li key={project}>
              <TransitionLink
                className={styles.item}
                tabIndex={isNavOpen ? '0' : '-1'}
                to={`/projects/${project}`}
              >
                {project === 'oasa' ? 'Oasa.Live' : project}
              </TransitionLink>
            </li>
          ))}
          <li>
            <TransitionLink
              className={styles.item}
              tabIndex={isNavOpen ? '0' : '-1'}
              to="/projects"
            >
              All projects
            </TransitionLink>
          </li>
        </ul>
      </nav>
      <ThemeSideBar
        isProjectPage={isProjectPage}
        location={location}
        projects={projects}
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
