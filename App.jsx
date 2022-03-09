import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import moment from 'moment';
import 'moment/locale/fr';

import COLORS from 'constants/colors';

import Navigation from 'navigation/Navigation';

const App = () => {
  // TODO change locale
  moment.locale('fr');

  return (
    <SafeAreaProvider>
      <StatusBar style="light" translucent backgroundColor={COLORS.DARK_BLUE} />
      <Navigation />
    </SafeAreaProvider>
  );
};

export default App;
