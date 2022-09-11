import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';

const styles = StyleSheet.create({
  button: {
    borderBottomWidth: 1,
    paddingVertical: 25,
    borderColor: COLORS.GREY,
    marginHorizontal: 15,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
});

const FilterButton = ({ title, options }) => {
  const [open, setOpen] = useState(false);

  return (
    <CustomTouchableOpacity onPress={() => setOpen(!open)}>
      <View style={styles.button}>
        <View style={[{ display: 'flex', flexDirection: 'row' }, open && { marginBottom: 15 }]}>
          <MaterialCommunityIcons name="plus" size={20} color="black" />
          <Text>{title}</Text>
        </View>
        {open && (
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            {options?.map(value => (
              <CustomCheckbox
                key={value}
                title={value}
              />
            ))}
          </View>
        )}
      </View>
    </CustomTouchableOpacity>
  );
};

export default FilterButton;