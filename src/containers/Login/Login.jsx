import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  container: {
    height: WINDOW.height,
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: WINDOW.height * 0.05,
  },
  textBox: {
    marginBottom: WINDOW.height * 0.25,
  },
  textStyle: {
    color: COLORS.BLUE,
    marginTop: 5,
    alignSelf: 'flex-end',
  },
});

// TODO: add api for login
const Login = ({ navigation }) => {

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton={() => navigation.navigate('WelcomePage')}
    >
      <View style={styles.container}>
        <Header title="OnMatch" subtitle="Bon retour" margin/>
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
              label="Mot de passe"/>
            <CustomTouchableOpacity>
              <Text style={styles.textStyle}>
                Mot de passe oublié ?
              </Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.textBox}>
            <CustomButton text="Se connecter" />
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