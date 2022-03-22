import React from 'react';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import 'translation/i18n';

import COLORS from 'constants/colors';

import configureStore from 'redux/configureStore';

import Navigation from 'navigation/Navigation';

const store = configureStore();

const App = () => (
  <Provider store={store}>
    <SafeAreaProvider>
      <StatusBar style="light" translucent backgroundColor={COLORS.DARK_BLUE} />
      <Navigation />
    </SafeAreaProvider>
  </Provider>
);

export default App;
