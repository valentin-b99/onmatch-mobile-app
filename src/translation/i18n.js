import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import moment from 'moment';
import 'moment/locale/fr';

import fr from './components/fr';
import en from './components/en';

import { debug } from '../../config';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: callback => Localization.getLocalizationAsync().then(({ locale }) => {
    moment.locale(locale);
    callback(locale);
  }),
  init: () => {},
  cacheUserLanguage: () => {},
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',

    resources: {
      fr,
      en,
    },

    ns: [
      'common',
      'welcomePage',
    ],
    defaultNS: 'common',

    debug,

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;