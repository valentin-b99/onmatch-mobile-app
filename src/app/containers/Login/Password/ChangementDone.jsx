import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';
import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';



const ForgetPassword = ({ navigation }) => {
  const onNavigationPress = async () => {
    navigation.navigate('ConfirmChangePassword');
  };
  const onNewPassword = async () => {
    navigation.navigate('Login');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar marginRight="200px" text="Mot de passe" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <Text style={styles.forgotPasswordText}>
          Votre mot de passe à bien été modifié. Veuillez retourner sur la page de connexion
          {' '}
        </Text>
        <View style={styles.buttonView}>
          <CustomButton
            text="Retour sur la page de connexion"
            onPress={onNewPassword}
          />
        </View>
      </View>
    </View>
  );
};

export default ForgetPassword;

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
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '15%',
    marginRight: '15%',
    marginTop: '5%',
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },

  messageViews: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginTop: '20%',
  },

  buttonView: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: -100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
