import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomSwitch from 'components/Checkbox/CustomSwitch';
import CustomPickerMultiple from 'components/Picker/CustomPickerMultiple';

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
    diploma: '',
    fieldOfStudy: '',
    school: '',
    city: '',
  });
  const [schoolActually, setSchoolActually] = useState(false);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvTrainingInfo');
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
            placeholder="BAC"
            label="Diplôme"
            required
            value={info.diploma}
            onChange={handleOnChange('diploma')}
            style={styles.input}
          />
          <CustomInput
            placeholder="Informatique"
            label="Domaine d'études"
            required
            value={info.fieldOfStudy}
            onChange={handleOnChange('fieldOfStudy')}
            style={styles.input}
          />
          <CustomInput
            placeholder="EPITECH"
            label="Ecole"
            required
            value={info.school}
            onChange={handleOnChange('school')}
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
            <CustomSwitch
              title="Ceci est votre établissement actuel"
              checked={schoolActually}
              onPress={() => setSchoolActually(!schoolActually)}
              style={styles.switch}
              textStyle={{ color: COLORS.DARK_GREY }}
            />
          </View>
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
            Suivant
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvMandatoryInfo;