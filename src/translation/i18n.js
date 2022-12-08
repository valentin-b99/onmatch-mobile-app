import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import Constants from 'expo-constants';
import moment from 'moment';
import 'moment/locale/fr';

import fr from './components/fr';

const resources = {
  fr,
};

const fallbackLng = 'fr';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: callback => Localization.getLocalizationAsync().then(({ locale }) => {
    moment.locale(Object.keys(resources).some(l => l === locale) ? locale : fallbackLng);
    callback(locale);
  }),
  init: () => {},
  cacheUserLanguage: () => {},
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',

    fallbackLng,
    resources,

    ns: [
      'common',
    ],
    defaultNS: 'common',

    debug: Constants.manifest.extra.i18nDebug === 'true' || Constants.manifest.extra.i18nDebug === true,

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;