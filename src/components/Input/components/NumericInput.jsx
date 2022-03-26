import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const NumericInput = ({ value, onChange, placeholder, handleFocus, handleBlur }) => (
  <TextInput
    style={inputStyles.inputInput}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onFocus={handleFocus}
    onBlur={handleBlur}
    selectionColor={COLORS.BLUE_LIGHT}
    keyboardType="numeric"
  />
);

export default NumericInput;