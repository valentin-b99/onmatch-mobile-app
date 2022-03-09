import React, { useEffect } from 'react';
import { Animated, Easing, SafeAreaView, StyleSheet, Text, TouchableHighlight, View } from 'react-native';
import Layout from '../../components/Layout/Layout';
import FullLogo from '../../components/Logo/FullLogo';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';
import CentralLogo from './components/CentralLogo';

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    top: WINDOW.height * 0.1,
  }
});

const LoadingScreen = ({ startRotation = false }) => {

  let rotateValueHolder = new Animated.Value(0);

  const startImageRotateFunction = () => {
    rotateValueHolder.setValue(0);
    Animated.timing(rotateValueHolder, {
      toValue: 1,
      duration: 3000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => startImageRotateFunction());
  };

  const rotateData = rotateValueHolder.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  useEffect(() => {
    // while (startRotation === true) {
    //   startImageRotateFunction
    // }
  })
  return (
    <Layout type="full" containerStyle={styles.container}>
      <View style={styles.logo}>
        <FullLogo/>
        <TouchableHighlight
          onPress={startImageRotateFunction}
          style={styles.buttonStyle}>
          <Text style={styles.buttonTextStyle}>
            Start Image Rotate Function
          </Text>
        </TouchableHighlight>
        <CentralLogo style={{ transform: [{ rotate: rotateData }] }}/>
      </View>
    </Layout>
  );

};

export default LoadingScreen;
