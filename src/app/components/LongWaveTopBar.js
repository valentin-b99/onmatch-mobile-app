import React from 'react';
import { Dimensions, View } from 'react-native';
import WaveBar, { WaveBarRecruiter } from './Icons/WaveBar';

const LongWaveTopBar = ({ isRecruiter, children }) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  const ovalShape = {};

  const textPos = {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    height: '30%',
    top: windowHeight * 0.23,
  };

  return (
    <View style={ovalShape}>
      {isRecruiter ? (
        <WaveBarRecruiter height={windowHeight * 0.8} width={windowWidth} />
      ) : (
        <WaveBar height={windowHeight * 0.6} width={windowWidth * 1.7} />
      )}
      <View style={textPos}>{children}</View>
    </View>
  );
};

export default LongWaveTopBar;
