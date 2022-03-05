import React, { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import inputStyles from '../inputStyles';

const PasswordInput = ({ value, onChange, placeholder, setSelected }) => {
  const [show, setShow] = useState(true);

  return (
    <View style={{ flexDirection: 'row' }}>
      <TextInput
        style={[inputStyles.inputInput, { width: '92%' }]}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setSelected(true)}
        onBlur={() => setSelected(false)}
        secureTextEntry={show}
      />
      <TouchableOpacity onPress={() => setShow(!show)}>
        <MaterialCommunityIcons
          name="eye"
          color={show ? COLORS.DARK_GREY : COLORS.BLUE}
          size={20}
        />
      </TouchableOpacity>
    </View>
  );
};

export default PasswordInput;