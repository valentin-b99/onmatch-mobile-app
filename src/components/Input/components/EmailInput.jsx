import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const EmailInput = ({ value, onChange, placeholder, setSelected }) => (
  <TextInput
    style={inputStyles.inputInput}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    onFocus={() => setSelected(true)}
    onBlur={() => setSelected(false)}
    selectionColor={COLORS.BLUE_LIGHT}
    keyboardType="email-address"
  />
);

export default EmailInput;