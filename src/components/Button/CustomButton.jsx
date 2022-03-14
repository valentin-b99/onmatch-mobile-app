import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  boxButton: {
    height: 50,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonBlue: {
    backgroundColor: COLORS.BLUE,
    color: COLORS.WHITE,
  },
  buttonWhite: {
    backgroundColor: COLORS.WHITE,
    color: COLORS.BLUE,
  },
  squared: {
    borderRadius: 15,
  },
  disabled: {
    opacity: 0.6,
  },
});

/**
 * This is our button with all style needed. If you should add a button, use this one!
 *
 * @param {string} text - Define the text in the button.
 * @param {Function} onPress - Define the fuction when the button is pressed.
 * @param {boolean} invertColor - Define if the button should be blue with a white text or the inverse.
 *                                By default the button is blue with white text.
 * @param {boolean} squared - Define if the button should have a full rounded corners or not.
 *                            By default the button is completly rounded.
 * @param {boolean} disabled - Define if the button is disqbled.
 * @param {object} style - Define more style on the button if needed.
 * @param {object} textStyle - Define more style on the text if needed.
 */
const CustomButton = ({
  text = '',
  onPress,
  invertColor = false,
  squared = false,
  disabled = false,
  style,
  textStyle,
}) => (
  <TouchableOpacity onPress={!disabled ? onPress : null}>
    <View
      style={[
        styles.boxButton,
        invertColor ? styles.buttonWhite : styles.buttonBlue,
        squared && styles.squared,
        disabled && styles.disabled,
        style,
      ]}>
      <Text style={[styles.textButton, invertColor ? styles.buttonWhite : styles.buttonBlue, textStyle]}>{text}</Text>
    </View>
  </TouchableOpacity>
);

export default CustomButton;