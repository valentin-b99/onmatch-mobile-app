import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  boxButton: {
    borderRadius: 50,
    backgroundColor: COLORS.RED,
    height: 50,
    width: 50,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const RoundButton = ({ onPress = () => null, dislike = false, superlike = false, style = null }) => {
  let icon;
  let color;
  let iconColor;
  let size = { height: 50, width: 50 };

  if (superlike === true) {
    icon = 'star';
    color = COLORS.WHITE;
    iconColor = COLORS.BLUE_LIGHT;
    size = { height: 40, width: 40 };
  } else if (dislike === true) {
    icon = 'thumb-down';
    color = COLORS.RED;
    iconColor = COLORS.WHITE;
  } else {
    icon = 'thumb-up';
    color = COLORS.GREEN;
    iconColor = COLORS.WHITE;
  }

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[styles.boxButton, { backgroundColor: color, height: size.height, width: size.width }, style]}>
        <MaterialCommunityIcons name={icon} size={23} color={iconColor}/>
      </View>
    </TouchableOpacity>
  );
};

export default RoundButton;