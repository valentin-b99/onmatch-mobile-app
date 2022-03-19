import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import HelperText from 'components/Text/HelperText';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  input: {
    marginBottom: 30,
  },
});

// TODO: add api for login
const CreateCvMandatoryInfo = ({ navigation }) => {

  const [info, setInfo] = useState({
    firstName: '',
    lastName: '',
    country: '',
    city: '',
    phoneNumber: '',
  });

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload

    alert('coming soon');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      navigation={navigation}
      backButton
      scrollable
    >
      <View>
        <Header subtitle="Créer un CV" helper="Informations nécessaires" />
        <View style={styles.container}>
          <RequiredFields />
          <CustomInput
            placeholder="Julien"
            label="Prénom"
            required
            value={info.firstName}
            onChange={handleOnChange('firstName')}
            style={styles.input}
          />
          <CustomInput
            placeholder="Example"
            label="Nom"
            required
            value={info.lastName}
            onChange={handleOnChange('lastName')}
            style={styles.input}
          />
          <CustomInput
            placeholder="France"
            label="Pays"
            required
            value={info.country}
            onChange={handleOnChange('country')}
            style={styles.input}
          />
          <View style={styles.input}>
            <CustomInput
              placeholder="Marseille (13)"
              label="Ville"
              required
              value={info.city}
              onChange={handleOnChange('city')}
            />
            <HelperText grey style={{ marginTop: 5 }}>
              Indiquer une position géographique précise permet a OnMatch de vous suggérer
              un emploi correspondant à votre profil.
            </HelperText>
          </View>
          <CustomInput
            placeholder="+33 6 07 08 09 10"
            label="Numéro de téléphone"
            value={info.phoneNumber}
            onChange={handleOnChange('phoneNumber')}
            style={styles.input}
          />
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
            Suivant
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvMandatoryInfo;