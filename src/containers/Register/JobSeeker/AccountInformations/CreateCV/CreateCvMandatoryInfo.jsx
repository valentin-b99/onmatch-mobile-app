import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation('createCvMandatoryInfoPage');

  const mandatoryInfo = [
    'firstName',
    'lastName',
    'country',
    'city',
  ];
  const [info, setInfo] = useState({
    ...mandatoryInfo.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
  });

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload
    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvStudingInfo');

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvEducationInfo');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton
      scrollable
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          {mandatoryInfo.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`createCvMandatoryInfoPage:placeholder.${key}`)}
              label={t(`createCvMandatoryInfoPage:${key}`)}
              value={info[key]}
              onChange={handleOnChange(key)}
              style={styles.input}
            />
          ))}
          <HelperText grey style={{ marginTop: 5, marginBottom: 35 }}>
            {t('cityHelper')}
          </HelperText>
          <CustomInput
            placeholder={t('placeholder.phoneNumber')}
            label={t('phoneNumber')}
            value={info.phoneNumber}
            onChange={handleOnChange('phoneNumber')}
            style={styles.input}
          />
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvMandatoryInfo;