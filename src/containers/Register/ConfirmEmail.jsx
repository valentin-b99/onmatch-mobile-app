import React from 'react';
import { View, StyleSheet } from 'react-native';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';
import TextButton from 'components/Button/TextButton';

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
});

// TODO: add api for login
const ConfirmEmail = ({ navigation }) => {
  const container = useContainerDimensions();

  const handleConfirm = () => {
    // TODO confirm

    navigation.navigate('JobSeeker/AccountInformations/MandatoryInfoPage');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle="Bienvenue" margin />
        <View>
          <TitleText style={styles.title}>
            Confirmez votre email
          </TitleText>
          <HelperText style={styles.helper}>
            Nous vous avons envoyé un code de vérification à l&apos;adresse
            julien.example@gmai.com afin de confirmer votre compte.
          </HelperText>
          <CustomInput
            placeholder="************"
            type="password"
            label="Code de vérification"
          />
          <TextButton onPress={() => alert('Coming soon')} style={{ marginBottom: 70 }}>
            Vous n&apos;avez pas reçu notre code de vérification ?
          </TextButton>
          <CustomButton onPress={handleConfirm}>
            Continuer
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default ConfirmEmail;