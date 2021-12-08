import React from 'react';
import { View } from 'react-native';
import LongWaveTopBar from '../../../components/LongWaveTopBar';

export default function Background(props) {
  return (
    <View>
      <LongWaveTopBar isRecruiter={props.isRecruiter}>
        {props.children}
      </LongWaveTopBar>
    </View>
  );
}
