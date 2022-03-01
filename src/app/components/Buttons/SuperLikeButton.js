import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { TouchableOpacity } from 'react-native-gesture-handler';

import COLORS from 'constants/colors';


const styles = StyleSheet.create({
  btn: {
    height: 51,
    width: 51,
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
    backgroundColor: COLORS.WHITE,
  },
  icon: {
    paddingTop: '25%',
  },
});

const SuperLikeButton = ({ onPress = () => null }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.btn}>
        <Icon
          style={styles.icon}
          type="fontisto"
          name="star"
          color={COLORS.BLUE_LIGHT}
        />
      </View>
    </TouchableOpacity>
  );
};

export default SuperLikeButton;
