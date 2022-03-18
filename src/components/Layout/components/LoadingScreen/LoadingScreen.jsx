import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

import FullLogo from 'components/Logo/FullLogo';

import FullGradient from '../Gradient/FullGradient';

const styles = StyleSheet.create({
  containerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  loader: {
    width: 1000,
    height: 1000,
    marginTop: -350,
    marginBottom: -400,
  },
});

const ANIMATION_DURATION = 500;

const LoadingScreen = ({ loading, navigation }) => {
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const zIndexAnim = useRef(new Animated.Value(-10000)).current;

  useEffect(() => {
    if (loading) {
      if (navigation) navigation.setOptions({ tabBarStyle: { display: 'none' } });

      Animated.timing(
        opacityAnim,
        {
          toValue: 1,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
      Animated.timing(
        zIndexAnim,
        {
          toValue: 10000,
          duration: 0,
          useNativeDriver: false,
        }
      ).start();
    } else {
      Animated.timing(
        opacityAnim,
        {
          toValue: 0,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
      Animated.timing(
        zIndexAnim,
        {
          toValue: -10000,
          delay: ANIMATION_DURATION,
          duration: 0,
          useNativeDriver: false,
        }
      ).start();

      if (navigation) setTimeout(() => navigation.setOptions({ tabBarStyle: { display: 'flex' } }), ANIMATION_DURATION);
    }
  }, [loading, navigation]);

  return (
    <Animated.View style={[styles.containerWrapper, { opacity: opacityAnim, zIndex: zIndexAnim }]}>
      <FullGradient />
      <View style={styles.container}>
        <FullLogo />
        <View style={styles.loader}>
          <LottieView source={require('./components/loadingAnimation.json')} autoPlay loop />
        </View>
      </View>
    </Animated.View>
  );
};

export default LoadingScreen;
