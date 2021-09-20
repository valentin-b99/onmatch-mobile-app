import React from 'react';
import { Icon } from 'react-native-elements';
import { StyleSheet, View, Text } from 'react-native';
import GLOBALS from '../../../../constants';
import { TouchableOpacity } from 'react-native-gesture-handler';

const LikeButton = ({ onPress = () => null }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.btn}>
        <Icon
          style={styles.icon}
          type="fontisto"
          name="like"
          color={GLOBALS.DEFAULT_COLOR.WHITE}></Icon>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    height: 61,
    width: 61,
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
    backgroundColor: GLOBALS.COLOR.LIKE,
  },
  icon: {
    paddingTop: '25%',
  },
});

export default LikeButton;
