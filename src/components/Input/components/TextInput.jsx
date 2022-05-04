import React from 'react';
import { TextInput } from 'react-native';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';

const NormalInput = ({
  value,
  onChange,
  placeholder,
  handleFocus,
  handleBlur,
  multiline,
  numberOfLines = 4,
  autoCapitalize = 'sentences',
  autoCompleteType = 'off',
  textContentType = 'none',
  keyboardType = 'default',
}) => (
  <TextInput
    style={inputStyles.inputInput}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    onFocus={handleFocus}
    onBlur={handleBlur}
    selectionColor={COLORS.BLUE_LIGHT}
    multiline={multiline}
    numberOfLines={multiline ? numberOfLines : 1}
    autoCapitalize={autoCapitalize}
    autoCompleteType={autoCompleteType}
    textContentType={textContentType}
    keyboardType={keyboardType}
  />
);

export default NormalInput;