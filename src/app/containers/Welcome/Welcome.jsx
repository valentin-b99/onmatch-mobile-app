import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import i18n from 'i18n-js';
import CustomButton from '../../components/Buttons/CustomButton';
import Logo from '../../components/Icons/Logo';
import OnMatch from '../../components/Icons/OnMatch';


const Welcome = ({ navigation }) => {
  const onLoginPressed = async () => {
    navigation.navigate('Login');
  };

  const onRegisterPressed = async () => {
    navigation.navigate('Register');
  };

  return (
    <LinearGradient colors={['#000428', '#004E92']} style={styles.container}>
      <View style={styles.logoView}>
        <Logo />
        <OnMatch />
      </View>
      <Text
        style={{
          fontSize: 36,
          fontWeight: 'bold',
          color: '#fff',
          marginBottom: '35%',
        }}
      >
        {i18n.t('welcome')}
      </Text>
      <CustomButton
        text={i18n.t('login')} onPress={onLoginPressed}
      />
      <CustomButton
        text={i18n.t('register')} onPress={onRegisterPressed}
      />
    </LinearGradient>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '15%',
    marginTop: '2%',
  },
  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
