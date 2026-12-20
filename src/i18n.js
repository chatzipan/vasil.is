import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next, useTranslation } from 'react-i18next'

import translation_de from './locales/de/translations.json'
import translation_en from './locales/en-GB/translations.json'
import translation_el from './locales/el/translations.json'

const resources = {
  en: { translation: translation_en },
  'en-GB': { translation: translation_en },
  'en-US': { translation: translation_en },
  de: { translation: translation_de },
  'de-CH': { translation: translation_de },
  'de-DE': { translation: translation_de },
  el: { translation: translation_el },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en-GB',
    // Always start in English, like the server HTML. The browser language is
    // applied after the first render (see UIContext).
    lng: 'en-GB',
    debug: process.env.NODE_ENV === 'development',
    // Initialise synchronously, so the texts are there for the first render.
    // React 18 needs the first render to match the server HTML.
    initAsync: false,
    resources,
    react: {
      useSuspense: false,
    },
  })

export default i18n
