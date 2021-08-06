import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './src/app/navigation/navigation';

function App() {
  return (
    <SafeAreaProvider>
        <Navigation/>
        <StatusBar/>
    </SafeAreaProvider>
  );
}

export default App;