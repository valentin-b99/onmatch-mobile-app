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
  'description',
  'company',
  'city',
  'country',
  'fromDate',
  'toDate',
];

const CreateExperience = ({ navigation }) => {
  const { t } = useTranslation('createCvCreateExperiencePage');
  const { find, create, updateUser } = useStrapi();

  const [loading, setLoading] = useState(false);
  const [experience, setExperience] = useState({
    title: '',
    description: '',
    company: '',
    city: '',
    country: '',
    fromDate: null,
    toDate: null,
    isCurrent: true,
  });

  const handleOnChangeTextInput = key => e => setExperience({ ...experience, [key]: e.nativeEvent.text });

  const handleOnChangeDate = key => date => {
    setExperience({ ...experience, [key]: date });
  };

  const handleSubmit = async () => {
    setLoading(true);
    await create('/job-seekers/experiences', experience);
    const experiences = await find('/job-seekers/experiences');
    await updateUser({ experiences });
    setLoading(false);
    navigation.navigate('JobSeeker/CreateCV/ExperiencesListPage');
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
              value={experience[key]}
              onChange={handleOnChangeTextInput(key)}
              style={styles.input}
              multiline={key === 'description'}
            />
          ))}
          <CustomInput
            type="date"
            label={t('fromDate')}
            value={experience.fromDate}
            onChange={handleOnChangeDate('fromDate')}
            style={styles.input}
            t={t}
          />
          <CustomInput
            type="date"
            label={t('toDate')}
            value={experience.toDate}
            onChange={handleOnChangeDate('toDate')}
            style={styles.input}
            t={t}
          />
          <CustomSwitch
            title={t('isCurrent')}
            checked={experience.isCurrent}
            onPress={() => setExperience({ ...experience, isCurrent: !experience.isCurrent })}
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

export default CreateExperience;