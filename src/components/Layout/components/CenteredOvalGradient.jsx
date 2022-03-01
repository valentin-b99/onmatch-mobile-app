import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import window from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  shape: {
    zIndex: -1,
    position: 'absolute',
    height: window.height * 0.7,
    width: window.width * 1.3,
    borderRadius: 260,
    top: window.height * -0.25,
    left: (window.width / 2) - (window.width * 1.33 / 2),
    transform: [{ scaleX: 1.4 }],
  },
  large: {
    top: window.height * -0.1,
  },
});

const CenteredOvalGradient = ({ large }) => (
  <LinearGradient colors={[COLORS.BLUE_DARK, COLORS.BLUE]} style={[styles.shape, large && styles.large]} />
);

export default CenteredOvalGradient;