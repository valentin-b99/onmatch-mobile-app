import { TextInput, StyleSheet } from 'react-native';
import React from 'react';
import COLORS from 'constants/colors';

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
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    width: '90%',
    height: 45,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    fontSize: 18,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
});

export default RoundedTextInput;