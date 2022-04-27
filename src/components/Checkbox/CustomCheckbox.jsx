import React from 'react';
import { StyleSheet } from 'react-native';
import { CheckBox } from 'react-native-elements';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  container: {
    width: 'auto',
    alignSelf: 'flex-start',
    borderWidth: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: COLORS.TRANSPARENT,
  },
  text: {
    color: COLORS.DARK_GREY,
    fontWeight: '600',
  },
});

/**
 * This is our custom checkbox component with all style needed.
 *
 * @param {string} title - Define the text of the checkbox
 * @param {boolean} checked - Define if the checkbox is actualy checked or not.
 *                            Default: false
 * @param {Function} onPress - Define the action when the checkbox is pressed.
 * @param {boolean} circle - Define the icon of the checkbox as a circle. (default it is a square)
 *                           Default: false
 * @param {object} style - Define more style of the containter of the icon & text.
 * @param {object} textStyle - Define more text style.
 */
const CustomCheckbox = ({
  title,
  checked = false,
  onPress,
  circle = false,
  style,
  textStyle,
}) => (
  <CheckBox
    title={title}
    checked={checked}
    onPress={onPress}
    containerStyle={[styles.container, style]}
    textStyle={[styles.text, textStyle]}
    iconType="feather"
    checkedIcon={`check-${circle ? 'circle' : 'square'}`}
    checkedColor={COLORS.BLUE_LIGHT}
    uncheckedIcon={circle ? 'circle' : 'square'}
    uncheckedColor={COLORS.DARK_GREY}
  />
);

export default CustomCheckbox;
