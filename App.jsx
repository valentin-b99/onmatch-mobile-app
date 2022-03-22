import React from 'react';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import moment from 'moment';
import 'moment/locale/fr';

import COLORS from 'constants/colors';

import configureStore from 'redux/configureStore';

import Navigation from 'navigation/Navigation';

const store = configureStore();

const App = () => {
  // TODO change locale
  moment.locale('fr');

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="light" translucent backgroundColor={COLORS.DARK_BLUE} />
        <Navigation />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
