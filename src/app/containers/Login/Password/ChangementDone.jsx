import React, { useState } from 'react';
<<<<<<< HEAD
import { TouchableOpacity } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import Title from '../../../components/Title/Title';
=======
import { StyleSheet, Text, View } from 'react-native';
>>>>>>> 79af29e (Forget Password)

import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';

<<<<<<< HEAD
import CustomTextInput from '../../../components/TextInput/CustomTextInput';

export default function ForgetPassword({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmPassword] = useState('');
 

  const onNavigationPress = async () => {
    navigation.navigate('NewPassword');
  };

  const onLoginPress = async () => {
    navigation.navigate('BottomBarJobSeeker');
  };
  const onForgetPassword = async () => {
    navigation.navigate('ChangementDone');
=======

export default function ForgetPassword({ navigation }) {
  const onNavigationPress = async () => {
    navigation.navigate('ConfirmChangePassword');
>>>>>>> 79af29e (Forget Password)
  };
  const onNewPassword = async () => {
    navigation.navigate('Login');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar marginRight="200px" text="Changement effectué" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <Text marginRight="80%"style={styles.forgotPasswordText}> 
        Votre mot de passe à bien été modifié. Veuillez retourner sur la page de connexion </Text>
        <View style={styles.buttonView}>
            <CustomButton
                backgroundColor={GLOBALS.COLOR.PRIMARY}
                color={GLOBALS.DEFAULT_COLOR.WHITE}
                text="Retour sur la page de connexion"
                onPress={onNewPassword}
            />
        </View>
      </View>
    </View>
  );
}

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
    borderBottomColor: '#000',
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
    color: '#004E92',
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
