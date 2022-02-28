import React from 'react';
import { Text, TouchableOpacity, Dimensions, View } from 'react-native';

import { Entypo } from '@expo/vector-icons';
import COLORS from 'constants/colors';
import WaveBar from './Icons/WaveBar';

const WaveTopBar = ({ title = '', text = '', onPress = () => null }) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  const ovalShape = {
    position: 'absolute',
    top: 0,
    left: 0,
  };

  const textPos = {
    position: 'absolute',
    justifyContent: 'center',
    height: '30%',
    top: windowHeight * 0.12,
    left: windowWidth * 0.08,
  };

  const returnButton = {
    position: 'absolute',
    top: windowHeight * 0.05,
    left: windowWidth * 0.01,
  };

  return (
    <View style={ovalShape}>
      <WaveBar height={350} width={windowWidth} />
      <TouchableOpacity
        onPress={onPress}
        style={returnButton}
        activeOpacity={0.7}
      >
        <Entypo name="chevron-left" size={32} color={COLORS.WHITE} /> 
      </TouchableOpacity>
      <View style={textPos}>
        <Text
          style={{
            fontSize: 50,
            fontWeight: 'bold',
            color: COLORS.WHITE,
          }}
        >
          OnMatch.
        </Text>
        <Text
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            color: COLORS.WHITE_07,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            marginTop: 15,
            color: COLORS.WHITE_07,
          }}
        >
          {text}
        </Text>
      </View>
    </View>
  );
};

export default WaveTopBar;
