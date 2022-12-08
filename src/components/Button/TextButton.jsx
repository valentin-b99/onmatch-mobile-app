import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  textButton: {
    color: COLORS.BLUE,
    marginTop: 5,
    paddingTop: 5,
    paddingBottom: 5,
  },
  disabled: {
    opacity: 0.6,
  },
});

/**
 * This is our button with all style needed. If you should add a button, use this one!
 *
 * @param {string|object} children - Define the text in the button.
 * @param {Function} onPress - Define the fuction when the button is pressed.
 * @param {boolean} disabled - Define if the button is disqbled.
 * @param {object} style - Define more style on the button if needed.
 */
const TextButton = ({
  children,
  onPress,
  disabled = false,
  style,
}) => (
  <CustomTouchableOpacity onPress={!disabled ? onPress : null}>
    <Text style={[styles.textButton, disabled && styles.disabled, style]}>
      {children}
    </Text>
  </CustomTouchableOpacity>
);

export default TextButton;