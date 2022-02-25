import React from 'react';
import { View, Dimensions } from 'react-native';

import WaveBar from '../../../components/Icons/WaveBar';

const windowWidth = Dimensions.get('window').width;

const ovalShape = {
  position: 'absolute',
  top: 0,
  left: 0,
};

const BackgroundWave = props => {
  return (
    <View style={ovalShape}>
      <WaveBar height={350} width={windowWidth} />
      <View style={{ position: 'absolute' }}>{props.children}</View>
    </View>
  );
};

export default BackgroundWave;
