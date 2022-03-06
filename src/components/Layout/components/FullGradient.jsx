import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import window from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  shape: {
    zIndex: -1,
    position: 'absolute',
    height: window.height,
    width: window.width,
    top: 0,
    left: 0,
  },
});

const FullGradient = () => (
  <LinearGradient colors={[COLORS.BLUE_DARK, COLORS.BLUE]} style={styles.shape} />
);

export default FullGradient;