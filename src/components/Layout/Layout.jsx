import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';

import OvalGradient from './components/OvalGradient';
import WaveGradient from './components/WaveGradient';

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: StatusBar.currentHeight + 20,
  },
});

const Layout = ({
  wave = false,
  size = 'normal',
  avatar = null,
  closeButton = false,
  backButton = false,
  isRecruiter = false,
  children,
}) => (
  <View>
    {wave ? (
      <WaveGradient size={size} />
    ): (
      <OvalGradient size={size} />
    )}
    <View style={styles.container}>
      {children}
    </View>
  </View>
);

export default Layout;
