import React from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

import FullLogo from 'components/Logo/FullLogo';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  loader: {
    width: 300,
    height: 300,
    marginTop: '20%',
  },
});

const LoadingCards = () => (
  <View style={styles.container}>
    <View style={{ position: 'absolute', paddingTop: 60, zIndex: 1 }}>
      <FullLogo varient="blue" width={100} />
    </View>
    <View style={styles.loader}>
      <LottieView source={require('./components/loadingAnimation.json')} autoPlay loop />
    </View>
  </View>
);

export default LoadingCards;
