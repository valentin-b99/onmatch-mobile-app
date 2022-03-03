import React from 'react';
import { Text, View } from 'react-native';

import Layout from 'components/Layout/Layout';
import RoundButton from '../../components/Boutons/RoundButton';
import CustomButton from '../../components/Boutons/CustomButton';

const Welcome = () => (
  <Layout>
    <View>
      <Text>WELCOME</Text>
      <Text>WELCOME</Text>
      <Text>WELCOME</Text>
      <Text>WELCOME</Text>
      <Text>WELCOME</Text>
      <Text>WELCOME</Text>
      <RoundButton dislike/>
      <RoundButton superlike/>
      <RoundButton />
      <CustomButton text="CustomButton"/>
      <CustomButton text="CustomButton" invertColor/>
      <CustomButton text="CustomButton" squared/>
      <CustomButton text="CustomButton" invertColor squared/>
    </View>
  </Layout>
);

export default Welcome;
