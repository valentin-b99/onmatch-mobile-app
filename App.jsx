import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import Navigation from 'navigation/Navigation';
import Layout from 'components/Layout/Layout';

const styles = StyleSheet.create({
  container: {
    color: '#fff',
  },
});

const App = () => (
  <View>
    <StatusBar style="light" translucent />
    <Navigation />
    <Layout>
      <View>
        <Text style={styles.container}>Open up App.js to start working on your app!</Text>
      </View>
    </Layout>
  </View>
);

export default App;
