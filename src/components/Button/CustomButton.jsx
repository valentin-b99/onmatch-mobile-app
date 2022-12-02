import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  textButton: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  buttonBlue: {
    backgroundColor: COLORS.BLUE,
  },
  buttonWhite: {
    backgroundColor: COLORS.WHITE,
  },
  textButtonBlue: {
    color: COLORS.WHITE,
  },
  textButtonWhite: {
    color: COLORS.BLUE,
  },
  squared: {
    borderRadius: 15,
  },
  disabled: {
    opacity: 0.6,
  },
});

/**
 * This is our button with all style needed. If you should add a button, use this one!
 *
 * @param {string|object} children - Define the text in the button.
 * @param {Function} onPress - Define the function when the button is pressed.
 * @param {Function} onPressIn - Define the function when the button is pressed (before onPress).
 * @param {boolean} invertColor - Define if the button should be blue with a white text or the inverse.
 *                                By default the button is blue with white text.
 * @param {boolean} squared - Define if the button should have a full rounded corners or not.
 *                            By default the button is completly rounded.
 * @param {boolean} disabled - Define if the button is disqbled.
 * @param {object} style - Define more style on the button if needed.
 * @param {object} textStyle - Define more style on the text if needed.
 * @param small {boolean} small - Define if the button is small
 */
const CustomButton = ({
  children,
  onPress,
  onPressIn,
  invertColor = false,
  squared = false,
  disabled = false,
  style,
  textStyle,
  small = false,
}) => {
  const dynamicStyle = StyleSheet.create({
    boxButton: {
      height: small ? 30 : 50,
      borderRadius: 50,
      paddingLeft: '5%',
      paddingRight: '5%',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

  return (
    <CustomTouchableOpacity
      onPress={!disabled ? onPress : undefined}
      onPressIn={!disabled ? onPressIn : undefined}
      disabled={disabled}
    >
      <View style={[
        dynamicStyle.boxButton,
        invertColor ? styles.buttonWhite : styles.buttonBlue,
        squared && styles.squared,
        disabled && styles.disabled,
        style,
      ]}>
        <Text style={[styles.textButton, invertColor ? styles.textButtonWhite : styles.textButtonBlue, textStyle]}>
          {children}
        </Text>
      </View>
    </CustomTouchableOpacity>
  );
};

export default CustomButton;