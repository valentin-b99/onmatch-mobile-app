import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as DocumentPicker from 'expo-document-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import HelperText from 'components/Text/HelperText';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import ErrorModal from '../../../../../components/Modal/ErrorModal';

const MANDATORY_INFO = [
  'firstName',
  'lastName',
  'country',
  'city',
];

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.2,
  },
  input: {
    marginBottom: 30,
  },
});

const CreateCvMandatoryInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvMandatoryInfoPage');
  const [image, setImage] = useState(null);
  const [date, setDate] = useState(new Date());
  const [error, setError] = useState([{}, false]);
  const [displayDate, setDisplayDate] = useState(false);
  const { find, uploadMedia, create, getUser } = useStrapi();
  const currentUser = getUser();

  const [info, setInfo] = useState({
    ...MANDATORY_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
  });

  useEffect(async () => {
    const res = await find('user-informations/me');
    res?.birth_date && setDate(new Date(res?.birth_date));
    setInfo({
      ...info,
      city: res?.city ?? '',
      country: res?.country ?? '',
      description: res?.description ?? '',
      firstName: res?.first_name ?? '',
      lastName: res?.last_name ?? '',
      phoneNumber: res?.phone ?? '',
      title: res?.title ?? '',
      avatar: res?.avatar?.[0]?.id ?? 14,
      birthDate: new Date(res?.birth_date),
    });
  }, []);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setDisplayDate(false);
    if (currentDate) {
      setDate(currentDate);
      setInfo({
        ...info,
        birthDate: currentDate,
      });
    }
  };

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const checkIfEmpty = () => {
    if (info.firstName === '') throw Error('missing data');
    if (info.city === '') throw Error('missing data');
    if (info.lastName === '') throw Error('missing data');
    if (info.country === '') throw Error('missing data');
    if (info.title === '') throw Error('missing data');
  };

  const handleSubmit = async () => {
    try {
      checkIfEmpty();
      const file = await uploadMedia(image?.uri, image?.mimeType, image?.name);

      await create('userInformations/addUserInfo', {
        ...info,
        avatar: file?.[0]?.id ?? 14,
      });
      if (currentUser.type === 'recruiter')
        navigation.navigate('Recruiter/CreateCompany');
      else
        navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvEducationInfoPage');
    } catch (e) {
      setError(e);
    }
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton={currentUser.type !== 'recruiter'}
      scrollable
    >
      <View>
        <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
        {currentUser.type === 'recruiter' && <Header subtitle={t('subtitle_rec')} helper={t('helper_rec')} />}
        {currentUser.type === 'job_seeker' && <Header subtitle={t('subtitle_js')} helper={t('helper_js')} />}
        <View style={styles.container}>
          <RequiredFields t={t} />
          <CustomAvatar
            editable
            size="large"
            style={{ backgroundColor: 'grey', marginBottom: 10, alignSelf: 'center' }}
            uri={image?.uri}
            onPress={async () => {
              const result = await DocumentPicker.getDocumentAsync();
              setImage(result);
            }} />
          {MANDATORY_INFO.map(key => (
            <CustomInput
              t={t}
              key={key}
              placeholder={t(`placeholder.${key}`)}
              label={t(key)}
              value={info[key]}
              onChange={handleOnChange(key)}
              required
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
          <CustomButton onPress={() => setDisplayDate(!displayDate)} squared>Date de naissance</CustomButton>
          {displayDate && <DateTimePicker
            value={date}
            testID="dateTimePicker"
            onChange={onChange}
          />}
          <Text>{date && date.toLocaleString()}</Text>
          <HelperText grey style={{ marginTop: 5, marginBottom: 35 }}>
            {t('persoInfo')}
          </HelperText>
          <CustomInput
            t={t}
            placeholder={t('placeholder.title')}
            label={t('title')}
            value={info.title}
            required
            onChange={handleOnChange('title')}
            style={styles.input}
          />
          <CustomInput
            t={t}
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