import { Dimensions, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GLOBALS from '../../../../../constants';
import React from 'react';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export default function Background(props) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[GLOBALS.COLOR.PRIMARY_DARK, GLOBALS.COLOR.PRIMARY]}
        style={styles.ovale}
      />
      <View style={styles.ovale}/>
      {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ovale: {
    position: 'absolute',
    height: windowHeight * 0.7,
    width: windowWidth,
    borderRadius: 100,
    top: windowHeight * -0.3,
    transform: [{ scaleX: 1.2 }],
  },
});
