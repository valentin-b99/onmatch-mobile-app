import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { TouchableOpacity } from 'react-native-gesture-handler';

import COLORS from 'constants/colors';


const styles = StyleSheet.create({
  btn: {
    height: 61,
    width: 61,
    borderRadius: 50,
    borderColor: COLORS.TRANSPARENT,
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    backgroundColor: COLORS.RED,
  },
  icon: {
    paddingTop: '30%',
  },
});

const DislikeButton = ({ onPress = () => null }) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.btn}>
      <Icon
        style={styles.icon}
        type="fontisto"
        name="dislike"
        color={COLORS.WHITE}
      />
    </View>
  </TouchableOpacity>
);

export default DislikeButton;
