import React from 'react';
import { TextInput } from 'react-native';
import { View } from 'react-native';

import GLOBALS from '../../../../constants';

const CustomTextInput = ({
  style,
  placeholder = 'placehold',
  exemple = 'example',
  done = false,
  value,
  onChangeText,
  password = false,
  email = false,
}) => {
  if (password) {
    return (
      <View style={style}>
        <TextInput
          style={{ color: GLOBALS.DEFAULT_COLOR.BLACK, fontSize: 18 }}
          placeholder={placeholder}
          exemple={exemple}
          placeholderTextColor={GLOBALS.DEFAULT_COLOR.GREY_PLACEHORLDER}
          returnKeyType={!done ? 'next' : 'done'}
          value={value.value}
          onChangeText={onChangeText}
          errorText={value.error}
          secureTextEntry
        />
      </View>
    );
  } else if (email) {
    return (
      <View style={style}>
        <TextInput
          style={{ color: GLOBALS.DEFAULT_COLOR.BLACK, fontSize: 18 }}
          placeholder={placeholder}
          exemple={exemple}
          placeholderTextColor={GLOBALS.DEFAULT_COLOR.GREY_PLACEHORLDER}
          returnKeyType={!done ? 'next' : 'done'}
          value={value.value}
          onChangeText={onChangeText}
          errorText={value.error}
          autoCapitalize="none"
          autoCompleteType="email"
          textContentType="emailAddress"
          keyboardType="email-address"
        />
      </View>
    );
  } else {
    return (
      <View style={style}>
        <TextInput
          style={{
            color: GLOBALS.DEFAULT_COLOR.BLACK,
            fontSize: 18,
            height: 18,
          }}
          exemple={exemple}
          placeholder={placeholder}
          placeholderTextColor={GLOBALS.DEFAULT_COLOR.GREY_PLACEHORLDER}
          returnKeyType={!done ? 'next' : 'done'}
          value={value.value}
          onChangeText={onChangeText}
          errorText={value.error}
        />
      </View>
    );
  }
};

export default CustomTextInput;
