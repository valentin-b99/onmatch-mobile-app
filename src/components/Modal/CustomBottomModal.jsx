import React from 'react';
import { BottomSheet } from 'react-native-elements';
import { Platform, StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

import CustomButton from '../Button/CustomButton';

const styles = StyleSheet.create({
  button: {
    margin: 10,
  },
  container: {
    paddingHorizontal: 5,
    backgroundColor: COLORS.WHITE,
    paddingTop: 15,
    paddingBottom: 15 + (Platform.OS === 'ios' ? 50 : 0),
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.BLACK,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

/**
 * This is our custom bottom modal.
 *
 * @param {Function} t - Define the translate method.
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
const CustomBottomModal = ({
  t,
  title = '',
  buttons = [],
  isVisible = false,
  onCancelPress,
}) => (
  <BottomSheet
    modalProps={{ onRequestClose: onCancelPress }}
    isVisible={isVisible}
    containerStyle={{ marginBottom: Platform.OS === 'ios' ? -70 : 0 }}
  >
    <View style={styles.container}>
      <Text style={{ marginBottom: 20, textAlign: 'center' }}>{title}</Text>
      {buttons.map(value => (
        <CustomButton
          key={value.key}
          invertColor={value.invertColor}
          disabled={value.disabled}
          onPress={value.onPress}
          squared={value.squared}
          style={[{ marginBottom: 5 }, value.style]}
        >
          {value.text}
        </CustomButton>
      ))}
      {onCancelPress && (
        <CustomButton
          invertColor
          onPress={onCancelPress}
          textStyle={styles.cancelButtonText}
        >
          {t('common:cancel')}
        </CustomButton>
      )}
    </View>
  </BottomSheet>
);

export default CustomBottomModal;