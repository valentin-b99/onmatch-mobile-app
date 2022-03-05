import React from 'react';
import { TextInput } from 'react-native';
import inputStyles from '../inputStyles';

const EmailInput = ({ value, onChange, placeholder, setSelected }) => {
  return (
    <TextInput
      style={inputStyles.inputInput}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={() => setSelected(true)}
      onBlur={() => setSelected(false)}
      keyboardType="email-address"
    />
  );
};

export default EmailInput;