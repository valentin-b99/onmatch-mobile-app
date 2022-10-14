import React from 'react';
import { StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  shape: {
    position: 'absolute',
    height: WINDOW.height + StatusBar.currentHeight,
    width: WINDOW.width,
    top: 0,
    left: 0,
  },
});

const FullGradient = () => (
  <LinearGradient colors={[COLORS.BLUE_DARK, COLORS.BLUE]} style={styles.shape} />
);

export default FullGradient;