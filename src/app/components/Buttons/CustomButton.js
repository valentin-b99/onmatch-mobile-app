import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

import COLORS from 'constants/colors';

const CustomButton = ({
  backgroundColor = COLORS.BLUE,
  color = COLORS.WHITE,
  text = '',
  height = 50,
  width = '80%',
  onPress = () => null,
  marginBottom = '7%',
  fontSize = 18,
}) => {
  const style = {
    customButton: {
      width,
      borderRadius: 50,
      height,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor,
      marginBottom,
    },
    textButton: {
      color,
      fontSize,
      fontWeight: 'bold',
    },
  };

  return (
    <TouchableOpacity style={style.customButton} onPress={onPress}>
      <Text style={style.textButton}>{text}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;
