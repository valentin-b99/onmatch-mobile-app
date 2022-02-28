import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';
import CustomButton from '../../components/Buttons/CustomButton';
import OvalTopBar from '../../components/OvalTopBar';


import CustomTextInput from '../../components/TextInput/CustomTextInput';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onNavigationPress = async () => {
    navigation.navigate('Welcome');
  };

  const onLoginPress = async () => {
    navigation.navigate('BottomBarJobSeeker');
  };

  const onForgetPassword = async () => {
    navigation.navigate('ForgotPassword');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text="Bon Retour" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <CustomTextInput
          style={styles.inputView}
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder="Email"
          email={true}
        />
        <CustomTextInput
          style={styles.inputView}
          value={password}
          onChangeText={text => setPassword(text)}
          placeholder="Mot de passe"
          done
          password={true}
        />
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText} onPress={onForgetPassword}>Mot de passe oublié ?</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonView}>
        <CustomButton
          text="Se connecter"
          onPress={onLoginPress}
          marginBottom="1%"
        />
        <CustomButton
          backgroundColor={COLORS.TRANSPARENT}
          color={COLORS.BLUE}
          text="Pas encore enregistré ?"
          fontSize={13}
        />
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  inputViews: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '45%',
  },

  inputView: {
    alignSelf: 'stretch',
    padding: 5,
    marginLeft: '10%',
    borderBottomColor: COLORS.BLACK,
    marginRight: '10%',
    borderBottomWidth: 1,
    marginTop: '7%',
  },

  forgotPassword: {
    width: '50%',
    borderRadius: 10,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '1%',
    marginLeft: '40%',
  },

  forgotPasswordText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.BLUE,
  },

  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20%',
  },
});
