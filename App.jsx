import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import COLORS from 'constants/colors';

import Navigation from 'navigation/Navigation';

const App = () => (
  <SafeAreaProvider>
    <StatusBar style="light" translucent backgroundColor={COLORS.DARK_BLUE} />
    <Navigation />
  </SafeAreaProvider>
);

export default App;
