import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Sentry from 'sentry-expo';
import Navigation from './src/app/navigation/navigation';

Sentry.init({
  dsn: 'https://0e5ebd1ff2a640648f4d1d563c78cfc3@o999310.ingest.sentry.io/5965979',
  enableInExpoDevelopment: true,
  debug: true,
});

function App() {
  return (
    <SafeAreaProvider>
        <Navigation/>
        <StatusBar/>
    </SafeAreaProvider>
  );
}

export default App;