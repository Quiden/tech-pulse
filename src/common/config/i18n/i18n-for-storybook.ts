import aboutEn from '@public/locales/en/about.json';
import translationEn from '@public/locales/en/translation.json';
import aboutRu from '@public/locales/ru/about.json';
import translationRu from '@public/locales/ru/translation.json';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { LANGUAGES } from './languages';

const i18nForStorybook = i18n.createInstance();

i18nForStorybook.use(initReactI18next).init({
  lng: LANGUAGES.EN,
  fallbackLng: LANGUAGES.EN,
  resources: {
    [LANGUAGES.EN]: { translation: translationEn, about: aboutEn },
    [LANGUAGES.RU]: { translation: translationRu, about: aboutRu },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18nForStorybook;
