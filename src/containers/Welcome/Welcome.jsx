import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';

import Layout from 'components/Layout/Layout';
import WINDOW from 'constants/window';
import COLORS from 'constants/colors';
import FullLogo from '../../components/Logo/FullLogo';
import CustomButton from '../../components/Button/CustomButton';


const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'center',
    height: '100%',
    justifyContent: 'space-between',
  },
  topBox: {
    marginTop: 50,
    alignItems: 'center',
  },
  welcome: {
    marginTop: 25,
    color: COLORS.WHITE,
    fontSize: 36,
    fontWeight: 'bold',
  },
  bottomBox: {
    marginBottom: WINDOW.height * 0.1,
  },
});

const Welcome = ({ navigation }) => {

  //TODO: savoir si qqun et deja connecté
  useEffect(() => {
    if (navigation) navigation.setOptions({ tabBarStyle: { display: 'none' } });
  }, []);

  return (
    <Layout type="full" containerStyle={styles.container}>
      <View style={{ justifyContent: 'space-between' }}>
        <View style={styles.topBox}>
          <FullLogo/>
          <Text style={styles.welcome}>Bienvenue</Text>
        </View>
        <View style={styles.bottomBox}>
          <CustomButton
            text="Se connecter"
            invertColor
            style={{ marginBottom: 25 }}
            onPress={() => navigation.navigate('login')}
          />
          <CustomButton text="S'enregistrer" invertColor/>
        </View>
      </View>
    </Layout>
  );
};

export default Welcome;
