import React from 'react';
import { Platform, StyleSheet, Switch, Text, View } from 'react-native';

import COLORS from 'constants/colors';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 'auto',
    alignSelf: 'flex-start',
    marginLeft: Platform.OS === 'ios' ? -10 : -20,
    paddingLeft: 15,
    paddingRight: 15,
    backgroundColor: COLORS.TRANSPARENT,
  },
  switch: {
    marginRight: 5,
  },
  textWrapper: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  text: {
    color: COLORS.DARK_GREY,
    fontWeight: '600',
  },
});

/**
 * This is our custom switch component with all style needed.
 *
 * @param {string} title - Define the text of the switch
 * @param {boolean} checked - Define if the switch is actualy checked or not.
 *                            Default: false
 * @param {Function} onPress - Define the action when the switch value change.
 * @param {object} style - Define more style of the containter of the icon & text.
 * @param {object} switchStyle - Define more style on switch component.
 * @param {object} textStyle - Define more text style.
 */
const CustomSwitch = ({
  title,
  checked = false,
  onPress,
  style,
  switchStyle,
  textStyle,
}) => (
  <View style={[styles.container, style]}>
    <Switch
      value={checked}
      onValueChange={onPress}
      accessibilityState={{ checked }}
      thumbColor={COLORS.WHITE}
      trackColor={{
        false: COLORS.GREY_MIDDLE,
        true: COLORS.BLUE_LIGHT,
      }}
      ios_backgroundColor={COLORS.GREY_MIDDLE}
      style={[styles.switch, switchStyle]}
    />
    <CustomTouchableOpacity onPress={onPress} style={styles.textWrapper}>
      <Text style={[styles.text, textStyle]}>
        {title}
      </Text>
    </CustomTouchableOpacity>
  </View>
);

export default CustomSwitch;
