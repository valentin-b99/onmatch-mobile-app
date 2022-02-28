import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import COLORS from 'constants/colors';
import Title from '../../../components/Title/Title';

import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';


import CustomTextInput from '../../../components/TextInput/CustomTextInput';

const ForgetPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const onNavigationPress = async () => {
    navigation.navigate('Login');
  };
  const onNewPassword = async () => {
    navigation.navigate('NewPassword');
  };
  const onForgetPassword = async () => {
    navigation.navigate('Login');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar text="Mot de passe" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <Title  marginTop= "20" title= "Mot de passe oublié?"/>
        <Title  marginTop= "30" title= "Réinitialiser votre mot de passe"/>

        <Text style={styles.forgotPasswordText}>
          Veuillez indiquer l’adresse e-mail utilisee pour vous connecter. 
          Si nous trouvons un compte associe, nous vous enverrons des instructions 
          pour reinitialiser votre mot de passe
          {' '}
        </Text>
        <CustomTextInput
          style={styles.inputView}
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder="Adresse e-mail"
          exemple="example@example.com"
          email={true}
        />
        <View style={styles.buttonView}>
          <CustomButton
            text="Envoyer la demande"
            onPress={onNewPassword}
          />
        </View>
        <Text style={styles.returnLogin} onPress={onForgetPassword} >Retour sur la page de login</Text>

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
    backgroundColor: COLORS.GREY_LIGHT_SHADE,
    alignSelf: 'stretch',
    padding: 13,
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
    marginLeft: '10%',
    marginRight: '10%',
    marginTop: '10%',
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },

  returnLogin: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '10%',
    marginRight: '10%',
    marginTop: '10%',
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.BLUE,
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
