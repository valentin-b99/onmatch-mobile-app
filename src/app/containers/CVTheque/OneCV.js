import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';

const OneCV = ({ route, navigation }) => {
  const { id } = route.params;
  const [cv, setCv] = useState(null);

  useEffect(() => {
    setCv({

    });
  }, []);

  return (
    <View>
      <Button onPress={() => navigation.navigate("CVTheque")} title={'test'}></Button>
      <Button onPress={() => navigation.navigate("CVTheque")} title={'test'}></Button>
      <Text>{id}</Text>
    </View>
  );
};

export default OneCV;