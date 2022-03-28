import React from 'react';
import { TouchableOpacity } from 'react-native';

/**
 * This is our Touchable opacity.
 * The particularity of this one is to have a different default value of the props "activeOpacity".
 * And if there is no onPress props, the opacity doen't change on click.
 *
 * @param {*} props - Define all props possible on the TouchableOpacity component from react-native.
 */
const CustomTouchableOpacity = props => (
  <TouchableOpacity activeOpacity={props.onPress ? 0.75 : 1} {...props} />
);

export default CustomTouchableOpacity;
