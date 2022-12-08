import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.DARK_GREY,
    marginBottom: 8,
  },
});

/**
 * This component is our title text.
 *
 * @param {string} children - Define the title text.
 */
const TitleText = ({ children, style, ...rest }) => (
  <Text style={[styles.text, style]} {...rest}>
    {children}
  </Text>
);

export default TitleText;
