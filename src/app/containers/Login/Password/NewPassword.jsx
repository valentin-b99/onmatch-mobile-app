import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet, Text, View } from 'react-native';
import Title from '../../../components/Title/Title';

import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';

import CustomTextInput from '../../../components/TextInput/CustomTextInput';

export default function ForgetPassword({ navigation }) {
  const [verificationCode, setVerificationCode] = useState('');
  const onNavigationPress = async () => {
    navigation.navigate('Login');
  };

  const onLoginPress = async () => {
    navigation.navigate('BottomBarJobSeeker');
  };
  const onForgetPassword = async () => {
    navigation.navigate('ForgetPassword');
  };
  const onNewPassword = async () => {
    navigation.navigate('ConfirmChangePassword');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar text="Code de vérification" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
      <Title  marginTop= "20" title= "Envoi de votre code de vérification"/>
        <Text style={styles.forgotPasswordText}> 
        Nous vous avons envoyé un mail avec un code. Veuillez remplir le champ afin de vous authentifier et de modifier votre mot de passe </Text>

        <CustomTextInput
          style={styles.inputView}
          value={verificationCode}
          onChangeText={text => setVerificationCode(text)}
          placeholder="Code de vérification"
          verificationCode={true}
        />
        <View style={styles.buttonView}>
            <CustomButton
                backgroundColor={GLOBALS.COLOR.PRIMARY}
                color={GLOBALS.DEFAULT_COLOR.WHITE}
                text="Vérifier le code"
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
