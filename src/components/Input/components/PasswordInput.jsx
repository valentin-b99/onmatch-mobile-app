import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import inputStyles from '../inputStyles';

const PasswordInput = ({ value, onChange, placeholder, handleFocus, handleBlur, disabled }) => {
  const [obscures, setObscures] = useState(true);

  return (
    <View style={{ flexDirection: 'row' }}>
      <TextInput
        style={[inputStyles.inputInput, { width: '92%' }]}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        selectionColor={COLORS.BLUE_LIGHT}
        secureTextEntry={obscures}
        disabled={disabled}
      />
      <CustomTouchableOpacity onPress={() => setObscures(!obscures)}>
        <MaterialCommunityIcons
          name={obscures ? 'eye' : 'eye-off'}
          color={obscures ? COLORS.DARK_GREY : COLORS.BLUE}
          size={20}
        />
      </CustomTouchableOpacity>
    </View>
  );
};

export default PasswordInput;