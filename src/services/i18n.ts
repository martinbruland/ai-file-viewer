import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { locales } from '../constants/locales';

import enTranslations from '../translations/en-US.json';
import noTranslations from '../translations/nb-NO.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: Object.values(locales).map(item => item.id),
    fallbackLng: locales.no.id,
    lng: locales.no.id,
    detection: {
      order: ['queryString', 'cookie'],
      caches: ['cookie']
    },
    resources: {
      'en-US': { translation: { ...enTranslations } },
      'nb-NO': { translation: { ...noTranslations } }
    },
    react: {
      useSuspense: false
    },
    debug: false,
  });

export default i18n;