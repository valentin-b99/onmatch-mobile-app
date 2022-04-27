import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  picker: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderRadius: 4,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
    marginTop: 10,
    marginBottom: 10,
  },
});

/**
 * This is our custom picker (single value) with all style needed.
 *
 * @param {string} selectedValue - Define the selected value of the picker.
 * @param {Function} onValueChange - Define the action when the selected value change.
 * @param {object[]} options - Define all options list.
 *                             Data structure: {
 *                              value: "technical value of the option / should be unique and not null! / required",
 *                              label: "Text displayed for this option / required"
 *                              disabled: false / true, (default false, disable the option, the user cannot select it)
 *                             }
 * @param {string} placeholder - Define the text (not selectable) display before the list of options.
 * @param {object} style - Define more style if needed.
 */
const CustomPicker = ({
  selectedValue,
  onValueChange,
  options = [],
  placeholder,
  style,
}) => {
  const handleValueChange = value => {
    if (value === null) return;

    const itemSelected = options.find(i => i.value === value);
    if (itemSelected && itemSelected.disabled) return;

    if (onValueChange) onValueChange(value);
  };

  return (
    <View style={[styles.picker, style]}>
      <Picker selectedValue={selectedValue} onValueChange={handleValueChange}>
        {placeholder && <Picker.Item label={placeholder} value={null} color={COLORS.GREY_MIDDLE} />}
        {options.map(item => (
          <Picker.Item
            key={item.value}
            label={item.label}
            value={item.value}
            color={item.disabled ? COLORS.GREY_LIGHT_SHADE : item.color ?? COLORS.DARK_GREY}
          />
        ))}
      </Picker>
    </View>
  );
};

export default CustomPicker;
