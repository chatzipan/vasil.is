import React, { createContext, useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'

import { usePrevious } from '../hooks'

const UIContext = createContext({
  homepage: {
    projectPreviewOpen: false,
    setProjectPreviewOpen: () => {},
  },
  language: {
    language: 'en',
  },
  navigation: {
    handleLinkClick: () => true,
    linkClicked: false,
  },
  theme: {
    changeTheme: () => {},
    theme: 'light',
  },
})

export const UIProvider = ({ children, language, location }) => {
  const [theme, setTheme] = useState('light')
  const [linkClicked, setLinkClicked] = useState(false)
  const [projectPreviewOpen, setProjectPreviewOpen] = useState(false)
  const previousPathname = usePrevious(location.pathname)

  useEffect(() => {
    if (previousPathname !== location.pathname) {
      setLinkClicked(false)
    }
  }, [previousPathname, location.pathname])

  useEffect(() => {
    const initialTheme =
      window !== 'undefined' && 'localStorage' in window
        ? window.localStorage.getItem('theme')
        : 'light'

    // On a first visit nothing is stored yet. Fall back to the light theme.
    setTheme(initialTheme || 'light')
    if (!window.localStorage.getItem('theme')) {
      window.localStorage.setItem('theme', 'light')
    }
  }, [])

  const changeTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    window.localStorage.setItem('theme', newTheme)
    setTheme(newTheme)
  }, [theme])

  const handleLinkClick = useCallback(() => {
    setLinkClicked(true)
  }, [])

  const providedValues = {
    homepage: {
      projectPreviewOpen,
      setProjectPreviewOpen,
    },
    language: {
      language,
    },
    navigation: {
      handleLinkClick,
      linkClicked,
    },
    theme: {
      changeTheme,
      theme,
    },
  }

  return (
    <UIContext.Provider value={providedValues}>{children}</UIContext.Provider>
  )
}

export default UIContext
