import React from 'react';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PersistGate } from 'redux-persist/integration/react';


import 'translation/i18n';

import COLORS from 'constants/colors';

import { store, persistor } from 'redux/configureStore';

import Navigation from 'navigation/Navigation';

const App = () => {
  // React.useEffect(() => {
  //   SystemNavigationBar.navigationHide();
  // }, [])
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar style="light" translucent backgroundColor={COLORS.DARK_BLUE} />
          <Navigation />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
