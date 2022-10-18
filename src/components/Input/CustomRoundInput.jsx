import React, { useState } from 'react';
import { TextInput, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

export const MAX_HEIGHT = 200;

const styles = StyleSheet.create({
  textRoundInput: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderRadius: 20,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 5,
    paddingBottom: 5,
    fontSize: 13,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
    maxHeight: MAX_HEIGHT,
  },
});

/**
 * This is our input rounded with all style needed. This input is mainly used for search bar.
 *
 * @param {string} placeholder - Define the placeholder of the input.
 * @param {string} value - Define the value in the input.
 * @param {Function} onChangeText - Define the function when the text input value is changed.
 * @param {Function} onBlur - Define the function when the text input focus ending.
 * @param {object} style - Define more style on the input if needed.
 * @param {boolean} multiline - Define if the text input can accept multiple lines.
 * @param {string} autoCapitalize - Define if you want auto capitalize on the text input
 * @param {string} autoCompleteType - Define if you want auto completeType on the text input
 * @param {string} textContentType - Define the text content type of the text input
 * @param {string} keyboardType - Define the keyboard type of the text input
 * @param {boolean} autoResize - Define of the input is auto resized.
 * @param {Function} onContentSizeChange - Define the onContentSizeChange function
 */
const CustomRoundInput = ({
  placeholder = '',
  value,
  onChangeText,
  onBlur,
  style,
  multiline,
  autoCapitalize = 'sentences',
  autoCompleteType = 'off',
  textContentType = 'none',
  keyboardType = 'default',
  autoResize = true,
  onContentSizeChange,
}) => {
  const [height, setHeight] = useState(0);

  const handleOnContentSizeChange = e => {
    setHeight(e.nativeEvent.contentSize.height);
    if (onContentSizeChange) onContentSizeChange(e);
  };

  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={[styles.textRoundInput, autoResize && { height: Math.max(30, height + 10) }, style]}
      onContentSizeChange={handleOnContentSizeChange}
      onBlur={onBlur}
      multiline={multiline}
      autoCapitalize={autoCapitalize}
      autoCompleteType={autoCompleteType}
      textContentType={textContentType}
      keyboardType={keyboardType}
    />
  );
};

export default CustomRoundInput;
