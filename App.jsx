import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import Layout from 'components/Layout/Layout';

const styles = StyleSheet.create({
  container: {
    color: '#000',
  },
});

const App = () => (
  <>
    <StatusBar style="light" translucent />
    <Layout>
      <View style={styles.container}>
        <Text>Open up App.js to start working on your app!</Text>
      </View>
    </Layout>
  </>
);

export default App;
