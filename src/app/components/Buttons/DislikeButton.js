import React from 'react';
import { Icon } from 'react-native-elements';
import { StyleSheet, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import GLOBALS from '../../../../constants';

const DislikeButton = ({ onPress = () => null }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.btn}>
        <Icon
          style={styles.icon}
          type="fontisto"
          name="dislike"
          color={GLOBALS.DEFAULT_COLOR.WHITE}
        />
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
    backgroundColor: GLOBALS.COLOR.DISLIKE,
  },
  icon: {
    paddingTop: '30%',
  },
});

export default DislikeButton;
