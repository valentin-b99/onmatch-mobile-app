import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  textRoundInput: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    height: 40,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    fontSize: 13,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
});

/**
 * This is our input rounded with all style needed. This input is mainly used for search bar.
 *
 * @param {string} placeholder - Define the placeholder of the input.
 * @param {string} value - Define the value in the input.
 * @param {Function} onChangeText - Define the function when the text input value is changed.
 * @param {Function} onBlur - Define the function when the text input focus ending.
 * @param {object} style - Define more style on the input if needed.
 */
const CustomRoundInput = ({ placeholder = '', value, onChangeText, onBlur, style }) => (
  <TextInput
    placeholder={placeholder}
    value={value}
    onChangeText={onChangeText}
    style={[styles.textRoundInput, style]}
    onBlur={onBlur}>
  </TextInput>
);

export default CustomRoundInput;
