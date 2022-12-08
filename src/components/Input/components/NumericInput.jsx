import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const NumericInput = ({ value, onChange, placeholder, handleFocus, handleBlur, maxLength, disabled }) => (
  <TextInput
    style={inputStyles.inputInput}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onFocus={handleFocus}
    onBlur={handleBlur}
    selectionColor={COLORS.BLUE_LIGHT}
    keyboardType="numeric"
    maxLength={maxLength}
    disabled={disabled}
  />
);

export default NumericInput;