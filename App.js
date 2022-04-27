import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import i18n from 'i18n-js';
import * as Localization from 'expo-localization';
import COLORS from 'constants/colors';
import LoadScreen from './src/app/loadScreen/loadScreen';
import Translate from './src/app/translate/i18n';

const App = () => {
  i18n.translations = Translate.allTranslation;
  if (Localization.locale === 'fr-FR' || Localization.locale === 'en-FR' || Localization.locale === 'fr') {
    i18n.locale = 'fr';
  } else {
    i18n.locale = 'en';
  }
  i18n.fallbacks = true;

  return (
    <SafeAreaProvider>
      <LoadScreen />
      <StatusBar style="light" translucent backgroundColor={COLORS.BLACK} />
    </SafeAreaProvider>
  );
};
export default App;
