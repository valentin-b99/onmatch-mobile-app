import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

import COLORS from '../../constants/colors';

const styles = StyleSheet.create({
  textRoundInput: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    height: 40,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    fontSize: 13,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
});

const CustomRoundInput = ({ placeholder = '', style = null }) => {
  return (
    <TextInput
      placeholder={placeholder}
      style={[styles.textRoundInput, style]}>
    </TextInput>
  );
};

export default CustomRoundInput;
