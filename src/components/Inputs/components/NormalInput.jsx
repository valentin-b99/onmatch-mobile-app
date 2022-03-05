import React from 'react';
import { TextInput } from 'react-native';
import inputStyles from '../inputStyles';

const NormalInput = ({ value, onChange, placeholder, setSelected }) => {
  return (
    <TextInput
      style={inputStyles.inputInput}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      onFocus={() => setSelected(true)}
      onBlur={() => setSelected(false)}
    />
  );
};

export default NormalInput;