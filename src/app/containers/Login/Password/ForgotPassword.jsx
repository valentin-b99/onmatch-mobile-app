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
  const [email, setEmail] = useState('');
<<<<<<< HEAD
  const [password, setPassword] = useState('');
=======
>>>>>>> 79af29e (Forget Password)

  const onNavigationPress = async () => {
    navigation.navigate('Login');
  };
<<<<<<< HEAD

  const onLoginPress = async () => {
    navigation.navigate('BottomBarJobSeeker');
  };
  const onForgetPassword = async () => {
    navigation.navigate('ForgetPassword');
  };
=======
>>>>>>> 79af29e (Forget Password)
  const onNewPassword = async () => {
    navigation.navigate('NewPassword');
  };
  return (
    <View style={styles.container}>
      <OvalTopBar text="Mot de passe oublié" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
      <Title  marginTop= "20" title= "Mot de passe oublié"/>
        <Text style={styles.forgotPasswordText}> 
        Veuillez indiquer l’adresse e-mail utilisee pour vous connecter. 
        Si nous trouvons un compte associe, nous vous enverrons des instructions 
        pour reinitialiser votre mot de passe </Text>
        <CustomTextInput
          style={styles.inputView}
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder="Email"
          email={true}
        />
        <View style={styles.buttonView}>
            <CustomButton
                backgroundColor={GLOBALS.COLOR.PRIMARY}
                color={GLOBALS.DEFAULT_COLOR.WHITE}
                text="Envoyer la demande"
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
