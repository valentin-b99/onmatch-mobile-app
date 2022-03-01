import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import COLORS from 'constants/colors';


const styles = StyleSheet.create({
  customButton: {
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButton: {
    fontWeight: 'bold',
  },
});

const CustomButton = ({
  backgroundColor = COLORS.BLUE,
  color = COLORS.WHITE,
  text = '',
  height = 50,
  width = '80%',
  onPress = () => null,
  marginBottom = '7%',
  fontSize = 18,
}) => (
  <TouchableOpacity
    style={[styles.customButton, { width, height, backgroundColor, marginBottom }]}
    onPress={onPress}
  >
    <Text style={[styles.textButton, { color, fontSize }]}>
      {text}
    </Text>
  </TouchableOpacity>
);

export default CustomButton;
