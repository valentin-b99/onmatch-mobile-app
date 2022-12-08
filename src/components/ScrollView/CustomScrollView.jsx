import React from 'react';
import { ScrollView } from 'react-native';

const CustomScrollView = props => (
  <ScrollView
    showsVerticalScrollIndicator={false}
    showsHorizontalScrollIndicator={false}
    {...props}
  >
    {props.children}
  </ScrollView>
);

export default CustomScrollView;