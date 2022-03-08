import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const NormalInput = ({ value, onChange, placeholder, setSelected }) => (
  <TextInput
    style={inputStyles.inputInput}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    onFocus={() => setSelected(true)}
    onBlur={() => setSelected(false)}
    selectionColor={COLORS.BLUE_LIGHT}
  />
);

export default NormalInput;