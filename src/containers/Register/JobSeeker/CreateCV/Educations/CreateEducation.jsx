import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import DateTimePicker from '@react-native-community/datetimepicker';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomSwitch from 'components/Checkbox/CustomSwitch';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  input: {
    marginBottom: 30,
  },
  inputs: {
    marginBottom: 30,
    marginTop: 30,
  },
  button: {
    marginTop: 20,
    flexDirection: 'row',
  },
});

const TEXT_INPUTS = [
  'title',
  'school',
  'domain',
  'city',
  'country',
];

const CreateEducation = ({ navigation }) => {
  const { t } = useTranslation('createCvCreateEducationPage');
  const { find, create, getUser, setUser } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(false);
  const [education, setEducation] = useState({
    title: '',
    school: '',
    domain: '',
    city: '',
    country: '',
    fromDate: new Date(),
    toDate: new Date(),
    isCurrent: true,
  });
  const [displayToDate, setDisplayToDate] = useState(false);
  const [displayFromDate, setDisplayFromDate] = useState(false);

  const handleOnChangeTextInput = key => e => setEducation({ ...education, [key]: e.nativeEvent.text });

  const handleOnChangeFromDate = (event, selectedDate) => {
    setDisplayFromDate(false);
    if (selectedDate) {
      setEducation({ ...education, fromDate: selectedDate });
    }
  };

  const handleOnChangeToDate = (event, selectedDate) => {
    setDisplayToDate(false);
    if (selectedDate) {
      setEducation({ ...education, toDate: selectedDate });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    await create('/job-seekers/educations', education);
    const educations = await find('/job-seekers/educations');
    await setUser({ ...currentUser, educations });
    setLoading(false);
    navigation.navigate('JobSeeker/CreateCV/EducationsListPage');
  };

  const handleCancel = () => navigation.navigate('JobSeeker/CreateCV/EducationsListPage');

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton
      scrollable
      loading={loading}
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          {TEXT_INPUTS.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`placeholder.${key}`)}
              label={t(key)}
              value={education[key]}
              onChange={handleOnChangeTextInput(key)}
              style={styles.input}
            />
          ))}
          <CustomButton onPress={() => setDisplayFromDate(!displayFromDate)} squared>De:</CustomButton>
          {displayFromDate && (
            <DateTimePicker
              value={education.fromDate}
              onChange={handleOnChangeFromDate}
            />
          )}
          <Text>{education.fromDate && education.fromDate.toLocaleString()}</Text>
          <CustomButton onPress={() => setDisplayToDate(!displayToDate)} squared>A:</CustomButton>
          {displayToDate && (
            <DateTimePicker
              value={education.toDate}
              onChange={handleOnChangeToDate}
            />
          )}
          <Text>{education.toDate && education.toDate.toLocaleString()}</Text>
          <CustomSwitch
            title={t('isCurrent')}
            checked={education.isCurrent}
            onPress={() => setEducation({ ...education, isCurrent: !education.isCurrent })}
            style={styles.switch}
            textStyle={{ color: COLORS.DARK_GREY }}
          />
          <CustomButton onPress={handleSubmit} style={styles.button}>
            {t('common:save')}
          </CustomButton>
          <CustomButton onPress={handleCancel} style={styles.button} invertColor>
            {t('common:cancel')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateEducation;