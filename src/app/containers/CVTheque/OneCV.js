import React from 'react';
import { Button, Text, View } from 'react-native';

const OneCV = ({ route, navigation }) => {
  const { id } = route.params;

  return (
    <View>
      <Button onPress={() => navigation.navigate('CVTheque')} title={'test'}></Button>
      <Button onPress={() => navigation.navigate('CVTheque')} title={'test'}></Button>
      <Text>{id}</Text>
    </View>
  );
};

export default OneCV;