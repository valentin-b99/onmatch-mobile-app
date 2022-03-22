import React, { useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';

import jobSeekerConnected from 'mockData/jobSeekerConnected';

const styles = StyleSheet.create({

});

const Offer = ({ navigation, route: { params: { id } } }) => {
  const container = useContainerDimensions();

  useEffect(() => {
    if (id) return;

    alert('Oops, aucun id fourni...');
    navigation.navigate('HomePage');
  }, [id]);

  return (
    <Layout large avatar={jobSeekerConnected.avatar} backButton scrollable>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>Mes candidatures</Text>
        
      </View>
    </Layout>
  );
};

export default Offer;