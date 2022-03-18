import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const NormalInput = ({ value, onChange, placeholder, setSelected, multiline, numberOfLines = 4 }) => (
  <TextInput
    style={inputStyles.inputInput}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    onFocus={() => setSelected(true)}
    onBlur={() => setSelected(false)}
    selectionColor={COLORS.BLUE_LIGHT}
    multiline={multiline}
    numberOfLines={multiline ? numberOfLines : 1}
  />
);

export default NormalInput;