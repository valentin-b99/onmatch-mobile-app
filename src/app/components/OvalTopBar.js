import React from 'react';
import { Dimensions, TouchableOpacity , Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Entypo } from '@expo/vector-icons';

import GLOBALS from '../../../constants';

const OvalTopBar = ({ text = '', onPress = () => null }) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;

  const ovalShape = {
    position: 'absolute',
    height: windowHeight * 0.7,
    width: windowWidth * 1.3,
    borderRadius: 260,
    top: windowHeight * -0.25,
    left: windowWidth * -0.3,
    transform: [{ scaleX: 1.2 }],
  };

  const textPos = {
    justifyContent: 'center',
    height: '30%',
    top: windowHeight * 0.2,
    left: windowWidth * 0.08,
  };

  const returnButton = {
    top: windowHeight * 0.05,
    left: windowWidth * 0.01,
  };

  return (
    <View>
      <LinearGradient
        colors={[GLOBALS.COLOR.PRIMARY_DARK, GLOBALS.COLOR.PRIMARY]}
        style={ovalShape}
      />
      <TouchableOpacity
        onPress={onPress}
        style={returnButton}
        activeOpacity={0.7}
      >
        <Entypo name="chevron-left" size={32} color={GLOBALS.DEFAULT_COLOR.WHITE} />
      </TouchableOpacity>
      <View style={textPos}>
        <Text
          style={{
            fontSize: 50,
            fontWeight: 'bold',
            color: GLOBALS.DEFAULT_COLOR.WHITE,
          }}
        >
          OnMatch.
        </Text>
        <Text
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            color: '#ffffffAF',
          }}
        >
          {text}
        </Text>
      </View>
    </View>
  );
};

export default OvalTopBar;
