import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GLOBALS from '../../../../../constants';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const Background = (props) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[GLOBALS.COLOR.PRIMARY_DARK, GLOBALS.COLOR.PRIMARY]}
        style={styles.ovale}
      />
      <View style={styles.ovale}></View>
      {props.children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ovale: {
    position: 'absolute',
    height: windowHeight * 0.7,
    width: windowWidth * 1,
    borderRadius: 100,
    top: windowHeight * -0.3,
    transform: [{ scaleX: 1.2 }],
  },
});

export default Background;
