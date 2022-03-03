import React from 'react';
import { TextInput } from 'react-native';
import inputStyles from '../inputStyles';

const NormalInput = ({ placeholder, setSelected }) => {
  return (
    <TextInput
      style={inputStyles.inputInput}
      placeholder={placeholder}
      onFocus={() => setSelected(true)}
      onBlur={() => setSelected(false)}
    />
  );
};

export default NormalInput;