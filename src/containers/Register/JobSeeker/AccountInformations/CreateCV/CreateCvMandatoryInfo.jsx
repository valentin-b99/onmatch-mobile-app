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
const CreateCvMandatoryInfo = () => {
  const { t } = useTranslation('createCvMandatoryInfoPage');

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
      backButton
      scrollable
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          <CustomInput
            placeholder={t('placeholder.firstName')}
            label={t('firstName')}
            required
            value={info.firstName}
            onChange={handleOnChange('firstName')}
            style={styles.input}
          />
          <CustomInput
            placeholder={t('placeholder.lastName')}
            label={t('lastName')}
            required
            value={info.lastName}
            onChange={handleOnChange('lastName')}
            style={styles.input}
          />
          <CustomInput
            placeholder={t('placeholder.country')}
            label={t('country')}
            required
            value={info.country}
            onChange={handleOnChange('country')}
            style={styles.input}
          />
          <View style={styles.input}>
            <CustomInput
              placeholder={t('placeholder.city')}
              label={t('city')}
              required
              value={info.city}
              onChange={handleOnChange('city')}
            />
            <HelperText grey style={{ marginTop: 5 }}>
              {t('cityHelper')}
            </HelperText>
          </View>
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