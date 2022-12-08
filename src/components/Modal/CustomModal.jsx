import React from 'react';
import { Overlay } from 'react-native-elements';
import { Text, StyleSheet } from 'react-native';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomButton from 'components/Button/CustomButton';

const styles = StyleSheet.create({
  button: {
    width: WINDOW.width * 0.7,
    marginTop: 3,
    marginBottom: 3,
  },
  containerOverlay: {
    borderRadius: 15,
    padding: 25,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: WINDOW.width * 0.8,
    minWidth: WINDOW.width * 0.8,
    backgroundColor: COLORS.WHITE,
  },
  textPrimary: {
    marginBottom: 20,
    textAlign: 'center',
    color: COLORS.DARK_GREY,
    fontSize: 15,
  },
  textSecondary: {
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 20,
  },
});

/**
 * This is our custom modal.
 *
 * @param {Function} t - Define translation method.
 * @param {string} title - Define the title of the modal (explain why the modal is here)
 * @param {Object[]} buttons - Define the list of the buttons available.
 *                             This is the structure of one object button: {
 *                              key: "unique-key-of-the-button",
 *                              invertColor: false (default) / true, // used to display white button
 *                              text: "Text in the button action",
 *                              disabled: false (default) / true, // display the button as disabled
 *                              onPress: () => { Method executed when the button is press },
 *                              style: { add more style on the current button },
 *                             }
 * @param {boolean} isVisible - Define if the modal is open or not.
 *                              Default: false
 * @param {Function} onCancelPress - Define the method of the cancel button.
 *                                   If it is not defined, the button is not display.
 */
const CustomModal = ({
  t,
  title = '',
  buttons = [],
  isVisible = false,
  onCancelPress,
}) => (
  <Overlay isVisible={isVisible} onBackdropPress={onCancelPress} overlayStyle={styles.containerOverlay}>
    <Text style={styles.textPrimary}>{title}</Text>
    {buttons.map(value => (
      <CustomButton
        key={value.key}
        invertColor={value.invertColor}
        disabled={value.disabled}
        onPress={value.onPress}
        style={[styles.button, value.style]}
      >
        {value.text}
      </CustomButton>
    ))}
    {onCancelPress && (
      <CustomTouchableOpacity onPress={onCancelPress}>
        <Text style={styles.textSecondary}>
          {t('common:cancel')}
        </Text>
      </CustomTouchableOpacity>
    )}
  </Overlay>
);

export default CustomModal;