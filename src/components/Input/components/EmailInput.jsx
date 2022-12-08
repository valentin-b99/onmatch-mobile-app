import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const EmailInput = ({ value, onChange, placeholder, handleFocus, handleBlur, disabled }) => (
  <TextInput
    style={inputStyles.inputInput}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onFocus={handleFocus}
    onBlur={handleBlur}
    selectionColor={COLORS.BLUE_LIGHT}
    keyboardType="email-address"
    disabled={disabled}
  />
);

export default EmailInput;