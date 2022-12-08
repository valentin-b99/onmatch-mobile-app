import React from 'react';
import { TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import inputStyles from '../inputStyles';
import CustomTouchableOpacity from '../../TouchableOpacity/CustomTouchableOpacity';

const NormalInput = ({
  value,
  onChange,
  placeholder,
  handleFocus,
  handleBlur,
  multiline,
  numberOfLines = 4,
  autoCapitalize = 'sentences',
  autoCompleteType = 'off',
  textContentType = 'none',
  keyboardType = 'default',
  actionIconName,
  actionIconColor = COLORS.DARK_GREY,
  handleOnPressActionIcon,
  maxLength,
  disabled,
}) => (
  <View
    style={[
      { flexDirection: 'row', justifyContent: 'space-between' },
      actionIconName && handleOnPressActionIcon && { width: '93%' },
    ]}
  >
    <TextInput
      style={inputStyles.inputInput}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      onFocus={handleFocus}
      onBlur={handleBlur}
      selectionColor={COLORS.BLUE_LIGHT}
      multiline={multiline}
      numberOfLines={multiline ? numberOfLines : 1}
      autoCapitalize={autoCapitalize}
      autoCompleteType={autoCompleteType}
      textContentType={textContentType}
      keyboardType={keyboardType}
      maxLength={maxLength}
      disabled={disabled}
    />
    {actionIconName && handleOnPressActionIcon && (
      <CustomTouchableOpacity onPress={handleOnPressActionIcon}>
        <MaterialCommunityIcons
          name={actionIconName}
          color={actionIconColor}
          size={20}
        />
      </CustomTouchableOpacity>
    )}
  </View>
);

export default NormalInput;