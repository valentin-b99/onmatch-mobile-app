import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import Navigation from "./src/app/navigation/navigation.js"
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
        <Navigation/>
        <StatusBar/>
    </SafeAreaProvider>
  );
}

export default App;