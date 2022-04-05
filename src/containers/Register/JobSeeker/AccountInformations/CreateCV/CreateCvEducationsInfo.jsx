import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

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
  inputs :  {
    marginBottom: 30,
    marginTop: 30,
  },
});

// TODO: add api for login
const CreateCvEducationsInfo = ({ navigation }) => {

  const diplomes = [{
    id: 'BAC',
    item: 'BAC + 1',
  },
  {
    id: 'BTS',
    item: 'BTS COM',
  }, {
    id: 'BAC + 5',
    item: 'BAC + 5',
  }];

  const educationInfo = [
    'fieldOfStudy',
    'school',
    'city',
  ];
  const [info, setInfo] = useState({
    diploma: [],
    ...educationInfo.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
  });

  const  onChange = selectedValues => {

    setInfo({ ...info, diploma: selectedValues });
  };
  const [schoolActually, setSchoolActually] = useState(false);

  const { t } = useTranslation('createCvEducationPage');

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfo');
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
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields />
          <CustomPickerMultiple
            style = {styles.input}
            label={t('diploma')}
            options = {diplomes}
            selectedValues = {info.diploma}
            onValueChange = {onChange}

          />
          {educationInfo.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`createCvEducationPage:placeholder.${key}`)}
              label={t(`createCvEducationPage:${key}`)}
              value={info[key]}
              onChange={handleOnChange(key)}
              style={styles.input}
            />
          ))}
          <CustomSwitch
            title={t('actuallySchool')}
            checked={schoolActually}
            onPress={() => setSchoolActually(!schoolActually)}
            style={styles.switch}
            textStyle={{ color: COLORS.DARK_GREY }}
          />
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvEducationsInfo;