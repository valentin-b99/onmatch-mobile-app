import React from 'react';
import { Icon } from 'react-native-elements';
import { StyleSheet, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import GLOBALS from '../../../../constants';

const SuperLikeButton = ({ onPress = () => null }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.btn}>
        <Icon
          style={styles.icon}
          type="fontisto"
          name="star"
          color={GLOBALS.COLOR.PRIMARY_LIGHT}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    height: 51,
    width: 51,
    borderRadius: 50,
    borderColor: 'transparent',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    backgroundColor: GLOBALS.DEFAULT_COLOR.WHITE,
  },
  icon: {
    paddingTop: '25%',
  },
});

export default SuperLikeButton;
