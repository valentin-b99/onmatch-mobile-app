import React from 'react';
import { TextInput } from 'react-native';
import inputStyles from '../inputStyles';

const EmailInput = ({ placeholder, setSelected }) => {
  return (
    <TextInput
      style={inputStyles.inputInput}
      placeholder={placeholder}
      onFocus={() => setSelected(true)}
      onBlur={() => setSelected(false)}
      keyboardType="email-address"
    />
  );
};

export default EmailInput;