import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const SIZE_MAPPING = {
  normal: 55,
  small: 35,
  large: 75,
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: '500',
  },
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
 * @param {string} label - Define an optional label to the button
 */
const IconButton = ({
  name,
  Library = MaterialCommunityIcons,
  color = COLORS.WHITE_08,
  onPress,
  size = 'normal',
  label,
}) => (
  <CustomTouchableOpacity onPress={onPress}>
<<<<<<< HEAD
    <View style={styles.container}>
      <Library style={styles.boxIcon} name={name} size={SIZE_MAPPING[size]} color={color} />
      {label && (
        <Text style={styles.label}>
          {label}
        </Text>
      )}
    </View>
=======
    <Library style={styles.boxIcon} name={name} size={SIZE_MAPPING[size]} color={color} />
>>>>>>> 8db66e9 (hotfix: lint)
  </CustomTouchableOpacity>
);

export default IconButton;