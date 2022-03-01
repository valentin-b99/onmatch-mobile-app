import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import window from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  ovalShape: {
    zIndex: -1,
    position: 'absolute',
    height: window.height * 0.7,
    width: window.width * 1.3,
    borderRadius: 260,
    top: window.height * -0.25,
    left: window.width * -0.3,
    transform: [{ scaleX: 1.2 }],
  },
});

const OvalGradient = ({ size }) => (
  <LinearGradient colors={[COLORS.BLUE_DARK, COLORS.BLUE]} style={styles.ovalShape} />
);

export default OvalGradient;