import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: 70,
  },
  textStyle: {
    color: COLORS.BLUE,
    marginTop: 5,
    alignSelf: 'flex-end',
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
            <CustomTouchableOpacity onPress={() => navigation.navigate('ForgotPasswordPage')}>
              <Text style={styles.textStyle}>
                Mot de passe oublié ?
              </Text>
            </CustomTouchableOpacity>
          </View>
          <View>
            <CustomButton text="Se connecter" onPress={handleConnect} />
            <CustomTouchableOpacity onPress={() => navigation.navigate('RegisterPage')}>
              <Text style={[styles.textStyle, { alignSelf: 'center', marginTop: 15 }]}>
                Je n&apos;ai pas de compte
              </Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default Login;