import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: COLORS.BLACK,
  },
});

/**
 * This component is our helper text.
 *
 * @param {string} children - Define the title text.
 */
const HelperText = ({ children, style, ...rest }) => (
  <Text style={[styles.text, style]} {...rest}>
    {children}
  </Text>
);

export default HelperText;
