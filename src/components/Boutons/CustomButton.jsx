import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  boxButton: {
    height: 50,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonBlue: {
    backgroundColor: COLORS.BLUE,
    color: COLORS.WHITE,
  },
  buttonWhite: {
    backgroundColor: COLORS.WHITE,
    color: COLORS.BLUE,
  },
  squared: {
    borderRadius: 15,
  },
});

const CustomButton = ({ text = '', onPress = () => null, invertColor = false, squared = false, style = null }) => (
  <TouchableOpacity onPress={onPress}>
    <View
      style={[
        styles.boxButton,
        invertColor ? styles.buttonWhite : styles.buttonBlue,
        squared && styles.squared,
        style,
      ]}>
      <Text style={[styles.textButton, invertColor ? styles.buttonWhite : styles.buttonBlue]}>{text}</Text>
    </View>
  </TouchableOpacity>
);

export default CustomButton;