import React from 'react';
import { TouchableOpacity } from 'react-native';

/**
 * This is our Touchable opacity.
 * The particularity of this one is to have a different default value of the props "activeOpacity".
 *
 * @param {*} props - Define all props possible on the TouchableOpacity component from react-native.
 */
const CustomTouchableOpacity = props => (
  <TouchableOpacity activeOpacity={0.6} {...props} />
);

export default CustomTouchableOpacity;
