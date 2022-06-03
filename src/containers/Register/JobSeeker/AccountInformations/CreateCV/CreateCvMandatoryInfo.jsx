import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import HelperText from 'components/Text/HelperText';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import { useStrapi } from '../../../../../hooks/strapi';
import DatePicker from 'react-native-date-picker';

const MANDATORY_INFO = [
  'firstName',
  'lastName',
  'country',
  'city',
];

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
  const { request, find } = useStrapi();

  const [info, setInfo] = useState({
    ...MANDATORY_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
  });

  useEffect(async () => {
    const res = await request('GET', 'user-informations/me');
    setInfo({
      ...info,
      city: res?.city ?? '',
      country: res?.country ?? '',
      description: res?.description ?? '',
      firstName: res?.first_name ?? '',
      lastName: res?.last_name ?? '',
      phoneNumber: res?.phone ?? '',
      title: res?.title ?? '',
    });
  }, []);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = async () => {
    try {
      await request('POST', 'userInformations/addUserInfo' , { data: { info } });
      navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvEducationInfoPage');
    } catch (e) {
      console.error(e);
    }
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
          {MANDATORY_INFO.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`placeholder.${key}`)}
              label={t(key)}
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
          <HelperText grey style={{ marginTop: 5, marginBottom: 35 }}>
            {t('persoInfo')}
          </HelperText>
          <CustomInput
            placeholder={t('placeholder.title')}
            label={t('title')}
            value={info.title}
            onChange={handleOnChange('title')}
            style={styles.input}
          />
          <CustomInput
            placeholder={t('placeholder.description')}
            label={t('description')}
            value={info.description}
            onChange={handleOnChange('description')}
            multiline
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