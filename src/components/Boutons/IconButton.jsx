import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  boxIcon: {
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

const IconButton = ({
  small = false,
  large = false,
  color = COLORS.WHITE_08,
  name = 'help-circle-outline',
  onPress = () => null,
}) => {
  let iconSize;

  if (large) {
    iconSize = 75;
  } else if (small) {
    iconSize = 35;
  } else {
    iconSize = 55;
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <MaterialCommunityIcons style={styles.boxIcon} name={name} size={iconSize} color={color}/>
    </TouchableOpacity>
  );
};

export default IconButton;