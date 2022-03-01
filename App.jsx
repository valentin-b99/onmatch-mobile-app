import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Navigation from 'navigation/Navigation';

const App = () => (
  <SafeAreaProvider>
    <StatusBar style="light" translucent />
    <Navigation />
  </SafeAreaProvider>
);

export default App;
