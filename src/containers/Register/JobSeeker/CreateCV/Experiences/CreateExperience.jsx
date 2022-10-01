import React, { useState } from 'react';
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
  'description',
  'company',
  'city',
  'country',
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
    fromDate: new Date(),
    toDate: new Date(),
    isCurrent: true,
  });
  const [displayToDate, setDisplayToDate] = useState(false);
  const [displayFromDate, setDisplayFromDate] = useState(false);

  const handleOnChangeTextInput = key => e => setExperience({ ...experience, [key]: e.nativeEvent.text });

  const handleOnChangeFromDate = (event, selectedDate) => {
    setDisplayFromDate(false);
    if (selectedDate) {
      setExperience({ ...experience, fromDate: selectedDate });
    }
  };

  const handleOnChangeToDate = (event, selectedDate) => {
    setDisplayToDate(false);
    if (selectedDate) {
      setExperience({ ...experience, toDate: selectedDate });
    }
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
              value={experience[key]}
              onChange={handleOnChangeTextInput(key)}
              style={styles.input}
              multiline={key === 'description'}
            />
          ))}
          <CustomButton onPress={() => setDisplayFromDate(!displayFromDate)} squared>De:</CustomButton>
          {displayFromDate && (
            <DateTimePicker
              value={experience.fromDate}
              onChange={handleOnChangeFromDate}
            />
          )}
          <Text>{experience.fromDate && experience.fromDate.toLocaleString()}</Text>
          <CustomButton onPress={() => setDisplayToDate(!displayToDate)} squared>A:</CustomButton>
          {displayToDate && (
            <DateTimePicker
              value={experience.toDate}
              onChange={handleOnChangeToDate}
            />
          )}
          <Text>{experience.toDate && experience.toDate.toLocaleString()}</Text>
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