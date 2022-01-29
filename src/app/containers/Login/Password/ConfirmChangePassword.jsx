import React, { useState } from 'react';
<<<<<<< HEAD
import { TouchableOpacity } from 'react-native';
=======
>>>>>>> 79af29e (Forget Password)
import { StyleSheet, Text, View } from 'react-native';
import Title from '../../../components/Title/Title';

import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';

import CustomTextInput from '../../../components/TextInput/CustomTextInput';

export default function ForgetPassword({ navigation }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmPassword] = useState('');
 
  const onNavigationPress = async () => {
    navigation.navigate('NewPassword');
  };
<<<<<<< HEAD

  const onLoginPress = async () => {
    navigation.navigate('BottomBarJobSeeker');
  };
=======
>>>>>>> 79af29e (Forget Password)
  const onNewPassword = async () => {
    navigation.navigate('ChangementDone');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar text="Mot de passe" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
      <Title  marginTop= "20" title= "Mot de passe oublié"/>
        <Text style={styles.forgotPasswordText}> 
        Nouveau mot de passe </Text>
        <CustomTextInput
          style={styles.inputView}
          value={newPassword}
          onChangeText={text => setNewPassword(text)}
          placeholder="Nouveau mot de passe"
          newPassword={true}
        />
        <Text style={styles.forgotPasswordText}> 
        Confirmer votre nouveau mot de passe </Text>
        <CustomTextInput
          style={styles.inputView}
          value={confirmNewPassword}
          onChangeText={text => setConfirmPassword(text)}
          placeholder="Confirmer votre mot de passe"
          confirmNewPassword={true}
          />
        <View style={styles.buttonView}>
            <CustomButton
                backgroundColor={GLOBALS.COLOR.PRIMARY}
                color={GLOBALS.DEFAULT_COLOR.WHITE}
                text="Réinitialiser mon mot de passe"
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
    backgroundColor: '#B8C5D0',
    alignSelf: 'stretch',
    padding: 13,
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
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '10%',
    marginRight: '10%',
    marginTop: '5%',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000000',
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
