import React from 'react';
import { StyleSheet } from 'react-native';
import Icons from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const SIZE_MAPPING = {
  normal: 55,
  small: 35,
  large: 75,
};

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

/**
 * This icon button is used only if you need to have an icon clickable.
 *
 * @param {string} name - Define the icon name.
 * @param {object} Library - Define the icon library.
 *                           Choices: MaterialCommunityIcons (default) / AntDesign / Entypo / EvilIcons /
 *                                    Feather / Fontisto / FontAwesome / FontAwesome5 / Foundation /
 *                                    Ionicons / MaterialIcons / Octicons / SimpleLineIcons / Zocial
 * @param {string} color - Define the icon color.
 *                         Default: COLORS.WHITE_08
 * @param {Function} onPress - Define the fuction when the button is pressed.
 * @param {string} size - Define if the button size.
 *                        Choices: normal (default) / small / large
 */
const IconButton = ({
  name,
  Library = Icons.MaterialCommunityIcons,
  color = COLORS.WHITE_08,
  onPress,
  size = 'normal',
}) => (
  <CustomTouchableOpacity onPress={onPress}>
    <Library style={styles.boxIcon} name={name} size={SIZE_MAPPING[size]} color={color}/>
  </CustomTouchableOpacity>
);

export default IconButton;