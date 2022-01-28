import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';

import WaveBar from '../../../components/Icons/WaveBar';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const ovalShape = {
  position: 'absolute',
  top: 0,
  left: 0,
};

const BackgroundWave = (props) => {
  return (
    <View style={ovalShape}>
      <WaveBar height={350} width={windowWidth} />
      <View style={{ position: 'absolute' }}>{props.children}</View>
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
    width: windowWidth,
    borderRadius: 100,
    top: windowHeight * -0.3,
    transform: [{ scaleX: 1.2 }],
  },
});

export default BackgroundWave;
