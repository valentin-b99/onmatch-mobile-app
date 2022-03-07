import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  picker: {
    backgroundColor: COLORS.WHITE,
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

const CustomPicker = ({
  selectedValue,
  onValueChange,
  items = [],
  placeholder,
  style,
}) => {
  const handleValueChange = value => {
    if (value === null) return;

    const itemSelected = items.find(i => i.value === value);
    if (itemSelected && itemSelected.disabled) return;

    if (onValueChange) onValueChange(value);
  };

  return (
    <View style={[styles.picker, style]}>
      <Picker selectedValue={selectedValue} onValueChange={handleValueChange}>
        {placeholder && <Picker.Item label={placeholder} value={null} color={COLORS.GREY_MIDDLE} />}
        {items.map(item => (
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
