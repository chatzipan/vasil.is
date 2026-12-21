import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'
import { Link } from 'gatsby'
import { TransitionLink } from '../../atoms'
import { useTranslation } from 'react-i18next'

import Moon from '../../../assets/svgs/moon.svg'
import FlagEn from '../../../assets/svgs/flag_englang.svg'
import FlagDe from '../../../assets/svgs/flag_germany.svg'
import Home from '../../../assets/svgs/home.svg'
import ArrowRight from '../../../assets/svgs/chevron_right.svg'
import ArrowLeft from '../../../assets/svgs/chevron_left.svg'
import { useUI } from '../../../hooks'
import {
  localizePath,
  nextLanguage,
  stripLanguage,
} from '../../../utils/languages'

import { isLongPage } from '../../../content/projects'

import * as styles from './ThemeSideBar.module.css'

const flags = {
  de: FlagDe,
  en: FlagEn,
}

// The name of the language switch is in the language it leads to: the
// visitor who needs the switch may not read the language of the page
const switchLabel = {
  de: 'Auf Deutsch wechseln',
  en: 'Switch to English',
}

const mode = mode =>
  ({
    light: 'dark',
    dark: 'light',
  }[mode])

const getProjectUrls = (current, all) => {
  const count = all.length
  const currentInd = all.indexOf(current)
  const next = currentInd + 1 > count - 1 ? all[0] : all[currentInd + 1]
  const previous = currentInd - 1 < 0 ? all[count - 1] : all[currentInd - 1]

  return { currentInd: currentInd + 1, next, previous }
}

const ThemeSideBar = ({ isProjectPage, location, projects, toggleNav }) => {
  const {
    language: { language },
    navigation: { handleLinkClick },
    theme: { changeTheme, theme },
  } = useUI()
  const { t } = useTranslation()
  const FlagIcon = flags[language]
  const basePath = stripLanguage(location.pathname)
  const isAboutPage = ['/about', '/about/'].includes(basePath)
  const isProjectsPage = ['/projects', '/projects/'].includes(basePath)
  // The home page has the button for the menu of all projects too
  const hasMenu = isProjectPage || basePath === '/'
  const transitionDelay = isProjectsPage ? 0.5 : 1
  const classes = cx(styles.sidebar, {
    [styles.dark]: theme === 'dark',
    [styles.long]: isLongPage(basePath),
    [styles.withBlendMode]: isProjectPage && !isAboutPage && !isProjectsPage,
  })

  const current = basePath.split('/')[2]
  const { next, previous } = getProjectUrls(current, projects)
  const nextLang = nextLanguage(language)
  const themeBtnClasses = cx(styles.themeBtn, {
    [styles.reveal]: !isProjectPage,
  })

  const languageBtnClasses = cx(styles.languageBtn, {
    [styles.reveal]: !isProjectPage,
  })

  const handleArrowsClick = useCallback(() => {
    handleLinkClick()
  }, [])

  const handleHomeClick = useCallback(() => {
    handleLinkClick()
  }, [])

  return (
    <>
      <div className={classes}>
        <button
          className={themeBtnClasses}
          onClick={changeTheme}
          title={t(
            mode(theme) === 'dark' ? 'LABEL_DARK_MODE' : 'LABEL_LIGHT_MODE'
          )}
        >
          <Moon className={styles.icon} />
        </button>
        {hasMenu && (
          <button className={styles.menuToggle} onClick={toggleNav}>
            {t('LABEL_PROJECTS')}
          </button>
        )}
        <nav className={styles.nav}>
          {isProjectPage && (
            <>
              <TransitionLink
                aria-label={t('LABEL_HOME')}
                className={styles.link}
                exit={{ delay: transitionDelay }}
                onClick={handleHomeClick}
                to="/"
              >
                <Home alt={theme} className={styles.icon} />
              </TransitionLink>
              <TransitionLink
                aria-label={t('LABEL_NEXT_PROJECT')}
                className={styles.link}
                exit={{ delay: transitionDelay }}
                onClick={handleArrowsClick}
                to={`/projects/${next}`}
              >
                <ArrowRight alt={theme} className={styles.icon} />
              </TransitionLink>
              <TransitionLink
                aria-label={t('LABEL_PREVIOUS_PROJECT')}
                className={styles.link}
                exit={{ delay: transitionDelay }}
                onClick={handleArrowsClick}
                to={`/projects/${previous}`}
              >
                <ArrowLeft alt={theme} className={styles.icon} />
              </TransitionLink>
            </>
          )}
        </nav>
      </div>
      <Link
        aria-label={switchLabel[nextLang]}
        className={languageBtnClasses}
        hrefLang={nextLang}
        lang={nextLang}
        title={switchLabel[nextLang]}
        to={localizePath(basePath, nextLang)}
      >
        {FlagIcon && <FlagIcon className={styles.icon} />}
      </Link>
    </>
  )
}

ThemeSideBar.propTypes = {
  isProjectPage: PropTypes.bool,
  toggleNav: PropTypes.func,
}

export default ThemeSideBar
