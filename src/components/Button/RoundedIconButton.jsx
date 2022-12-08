import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  boxButton: {
    borderRadius: 500,
    backgroundColor: COLORS.RED,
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

/**
 * This is our icon button.
 *
 * @param {string} name - Define the icon name.
 * @param {object} Library - Define the icon library.
 *                           Choices: MaterialCommunityIcons (default) / AntDesign / Entypo / EvilIcons /
 *                                    Feather / Fontisto / FontAwesome / FontAwesome5 / Foundation /
 *                                    Ionicons / MaterialIcons / Octicons / SimpleLineIcons / Zocial
 * @param {string} backgroundColor - Define the background color of the button.
 *                                   Default: COLORS.BLUE
 * @param {string} iconColor - Define the icon color.
 *                             Default: COLORS.WHITE
 * @param {Function} onPress - Define the fuction when the button is pressed.
 * @param {number} buttonSize - Define the button size.
 *                              Default: 50
 * @param {number} iconSize - Define the icon size.
 *                            Default: 23
 * @param {object} style - Define more style on the button if needed.
 */
const RoundedIconButton = ({
  name,
  Library = MaterialCommunityIcons,
  backgroundColor = COLORS.BLUE,
  iconColor = COLORS.WHITE,
  onPress,
  buttonSize = 50,
  iconSize = 23,
  style,
}) => (
  <CustomTouchableOpacity onPress={onPress}>
    <View style={[styles.boxButton, { backgroundColor, height: buttonSize, width: buttonSize }, style]}>
      <Library name={name} size={iconSize} color={iconColor} />
    </View>
  </CustomTouchableOpacity>
);

export default RoundedIconButton;