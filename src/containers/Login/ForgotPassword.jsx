import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  title: {
    marginBottom: 15,
  },
  helper: {
    marginBottom: 20,
  },
  textStyle: {
    color: COLORS.BLUE,
    marginTop: 5,
    alignSelf: 'flex-end',
  },
});

// TODO: add api for login
const ForgotPassword = ({ navigation }) => {
  const container = useContainerDimensions();

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle="Mot de passe oublié" margin />
        <View>
          <TitleText style={{ marginBottom: 4 }}>
            Mot de passe oublié ?
          </TitleText>
          <TitleText style={styles.title}>
            Reinitialiser votre mot de passe.
          </TitleText>
          <HelperText style={styles.helper}>
            Veuillez indiquer l’adresse e-mail utilisée pour vous connecter.
            Si nous trouvons un compte associé, nous vous enverrons des instructions pour
            réinitialiser votre mot de passe.
          </HelperText>
          <CustomInput
            placeholder="julien.exemple@hotmail.com"
            style={{ marginBottom: 50 }}
            label="Email"
          />
          <View style={styles.textBox}>
            <CustomButton text="Envoyer la demande" />
            <CustomTouchableOpacity onPress={() => navigation.navigate('LoginPage')}>
              <Text style={[styles.textStyle, { alignSelf: 'center', marginTop: 15 }]}>
                Retourner à la connexion
              </Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default ForgotPassword;