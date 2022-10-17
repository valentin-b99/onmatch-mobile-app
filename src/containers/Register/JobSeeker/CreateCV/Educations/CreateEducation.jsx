import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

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
  'fromDate',
  'toDate',
];

const CreateEducation = ({ navigation }) => {
  const { t } = useTranslation('createCvCreateEducationPage');
  const { find, create, updateUser } = useStrapi();

  const [loading, setLoading] = useState(false);
  const [education, setEducation] = useState({
    title: '',
    school: '',
    domain: '',
    city: '',
    country: '',
    fromDate: null,
    toDate: null,
    isCurrent: true,
  });

  const handleOnChangeTextInput = key => e => setEducation({ ...education, [key]: e.nativeEvent.text });

  const handleOnChangeDate = key => date => {
    setEducation({ ...education, [key]: date });
  };

  const handleSubmit = async () => {
    setLoading(true);
    await create('/job-seekers/educations', education);
    const educations = await find('/job-seekers/educations');
    await updateUser({ educations });
    setLoading(false);
    navigation.navigate('JobSeeker/CreateCV/EducationsListPage');
  };

  const handleCancel = () => navigation.goBack();

  return (
    <Layout
      type="wave"
      small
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
          <CustomInput
            type="date"
            label={t('fromDate')}
            value={education.fromDate}
            onChange={handleOnChangeDate('fromDate')}
            style={styles.input}
            t={t}
          />
          <CustomInput
            type="date"
            label={t('toDate')}
            value={education.toDate}
            onChange={handleOnChangeDate('toDate')}
            style={styles.input}
            t={t}
          />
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