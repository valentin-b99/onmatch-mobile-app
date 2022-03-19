import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: COLORS.BLACK,
  },
  grey: {
    color: COLORS.DARK_GREY,
  },
});

/**
 * This component is our helper text.
 *
 * @param {string} children - Define the title text.
 */
const HelperText = ({ children, style, grey, ...rest }) => (
  <Text style={[styles.text, grey && styles.grey, style]} {...rest}>
    {children}
  </Text>
);

export default HelperText;
