import React from 'react';
import { View } from 'react-native';
import LongWaveTopBar from '../../../components/LongWaveTopBar';

const Background = ({ isRecruiter, children }) => {
  return (
    <View>
      <LongWaveTopBar isRecruiter={isRecruiter}>
        {children}
      </LongWaveTopBar>
    </View>
  );
};

export default Background;