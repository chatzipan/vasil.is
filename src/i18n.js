import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import translationDe from './locales/de/translations.json'
import translationEl from './locales/el/translations.json'
import translationEn from './locales/en-GB/translations.json'
import { defaultLanguage } from './utils/languages'

const resources = {
  de: { translation: translationDe },
  el: { translation: translationEl },
  en: { translation: translationEn },
}

const instances = {}

/*
 * One i18next instance per language. The language of a page comes from its
 * URL, so server and browser always render the same text.
 */
const getI18n = language => {
  if (!instances[language]) {
    const instance = i18next.createInstance()

    instance.use(initReactI18next).init({
      fallbackLng: defaultLanguage,
      // Synchronous, so the texts are there for the first render
      initAsync: false,
      lng: language,
      react: {
        useSuspense: false,
      },
      resources,
    })

    instances[language] = instance
  }

  return instances[language]
}

export default getI18n
