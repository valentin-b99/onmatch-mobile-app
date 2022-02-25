import { TextInput, StyleSheet } from 'react-native';
import React from 'react';

const RoundedTextInput = ({ placeholder }) => {
  return (
    <TextInput
      placeholder={placeholder}
      style={styles.textInput}>
    </TextInput>
  );
};

const styles = StyleSheet.create({
  textInput: {
    alignSelf: 'center',
    backgroundColor: '#F2F2F2',
    width: '90%',
    height: 45,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    fontSize: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
});

export default RoundedTextInput;