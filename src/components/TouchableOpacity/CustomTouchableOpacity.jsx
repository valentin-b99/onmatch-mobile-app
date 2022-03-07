import React from 'react';
import { TouchableOpacity } from 'react-native';

const CustomTouchableOpacity = props => (
  <TouchableOpacity activeOpacity={0.6} {...props} />
);

export default CustomTouchableOpacity;
