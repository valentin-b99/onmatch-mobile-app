import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import COLORS from 'constants/colors';
import Title from '../../components/Title/Title';

import CustomButton from '../../components/Buttons/CustomButton';
import OvalTopBar from '../../components/OvalTopBar';


import CustomTextInput from '../../components/TextInput/CustomTextInput';

const ForgetPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const onNavigationPress = async () => {
    navigation.navigate('Welcome');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text="Mot de passe oublié" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <View style={styles.messageViews}>
          <Title title= "Mot de passe oublié"/>
          <Text color={COLORS.BLACK}>
            Veuillez indiquer l’adresse e-mail utilisee pour vous connecter. Si nous trouvons un compte associe,
            nous vous enverrons des instructions pour reinitialiser votre mot de passe
          </Text>
        </View>
        <CustomTextInput
          style={styles.inputView}
          value={email}
          onChangeText={text => setEmail(text)}
          placeholder="Email"
          email={true}
        />
        <View style={styles.buttonView}>
          <CustomButton text="Envoyer la demande" />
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
