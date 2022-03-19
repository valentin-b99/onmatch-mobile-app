import React from 'react';
import { View, StyleSheet } from 'react-native';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import TextButton from 'components/Button/TextButton';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: 70,
  },
});

// TODO: add api for login
const Login = ({ navigation }) => {
  const container = useContainerDimensions();

  const handleConnect = () => {
    // TODO connect

    navigation.navigate('HomePage');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle="Bon retour" margin />
        <View>
          <View style={styles.inputBox}>
            <CustomInput
              placeholder="julien.exemple@hotmail.com"
              style={{ marginBottom: 30 }}
              label="Email"
            />
            <CustomInput
              placeholder="************"
              type="password"
              label="Mot de passe"
            />
            <TextButton onPress={() => navigation.navigate('ForgotPasswordPage')} style={{ alignSelf: 'flex-end' }}>
              Mot de passe oublié ?
            </TextButton>
          </View>
          <View>
            <CustomButton onPress={handleConnect}>
              Se connecter
            </CustomButton>
            <TextButton
              onPress={() => navigation.navigate('RegisterPage')}
              style={{ alignSelf: 'center', marginTop: 15 }}
            >
              Je n&apos;ai pas de compte
            </TextButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default Login;