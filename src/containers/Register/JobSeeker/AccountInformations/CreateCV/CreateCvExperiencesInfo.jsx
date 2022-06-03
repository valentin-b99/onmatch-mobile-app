import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import moment from 'moment';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import ExperienceCard from 'components/Card/ExperienceCard';
import CustomPicker from 'components/Picker/CustomPicker';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { useStrapi } from '../../../../../hooks/strapi';

const EXPERIENCES_INFO = [
  'titleOfFormation',
  'company',
  'city',
];

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

const MAX_YEAR_BEFORE_CHOICE = 80;

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  input: {
    marginBottom: 30,
  },
  row: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: 30,
    justifyContent: 'space-around',
  },
  button: {
    marginTop: 20,
    flexDirection: 'row',
  },
});

// TODO: add api for login
const CreateCvExperiencesInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvExperiencesPage');
  const { request } = useStrapi();

  const [info, setInfo] = useState({
    monthsBegin: [],
    yearsBegin: [],
    monthsFinish: [],
    yearsFinish: [],
    fromMonthBegin: '',
    fromYearBegin: '',
    toMonthFinish: '',
    toYearFinish: '',
    description: '',
    ...EXPERIENCES_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
  });
  // TODO
  // eslint-disable-next-line no-unused-vars
  const [experiencesCard, setExperiencesCard] = useState(jobSeekerConnected.experiences);

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });
  const handleOnChangeSelect = key => selectedValues => setInfo({ ...info, [key]: selectedValues });

  useEffect(async () => {
    const res = await request('GET', 'experiences/me');
    setInfo({
      ...info,
      description: res?.description ?? '',
      city: res?.city ?? '',
      company: res?.company ?? '',
      titleOfFormation: res?.title ?? '',
    });
  }, []);

  const handleSubmit = async () => {
    try {
      await request('POST', 'experiences/addExperience', { data: { info } });
    } catch (e) {
      console.error(e);
    }
    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfoPage');
  };

  const yearsChoices = useMemo(() => {
    const currentYearMin = moment().year() - MAX_YEAR_BEFORE_CHOICE;
    return Array.from(Array(MAX_YEAR_BEFORE_CHOICE), (_, i) => (currentYearMin + i).toString()).reverse();
  }, []);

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
          {/*experiencesCard.map(experience => (
            <ExperienceCard
              t={t}
              key={experience.id}
              avatar={experience.avatar}
              company={experience.company}
              title={experience.title}
              city={experience.city}
              longPressBottomModalProps={{
                title: t('whatDoYouWant'),
                buttons: [
                  {
                    text: t('onlyDelete'),
                    squared: true,
                    onPress: () => alert('coming soon'),
                  },
                  {
                    text: t('deleteAndSignal'),
                    invertColor: true,
                    onPress: () => alert('coming soon'),
                  },
                ],
              }}
            />
          ))*/}
          {EXPERIENCES_INFO.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`placeholder.${key}`)}
              label={t(key)}
              value={info[key]}
              onChange={handleOnChange(key)}
              style={styles.input}
            />
          ))}
          <Text>
            {t('begin')}
          </Text>
          <View style={styles.row}>
            <CustomPicker
              placeholder={t('months')}
              value={info.fromMonthBegin}
              options={MONTHS.map(month => ({
                value: month,
                label: t(`common:months.${month}`),
              }))}
              selectedValue={info.monthsBegin}
              onValueChange={handleOnChangeSelect('monthsBegin')}
              style={styles.input}
            />
            <CustomPicker
              placeholder={t('years')}
              value={info.fromYearBegin}
              options={yearsChoices.map(year => ({
                value: year,
                label: year,
              }))}
              selectedValue={info.yearsBegin}
              onValueChange={handleOnChangeSelect('yearsBegin')}
              style={styles.input}
            />
          </View>
          <Text>
            {t('end')}
          </Text>
          <View style={styles.row}>
            <CustomPicker
              placeholder={t('months')}
              value={info.toMonthFinish}
              options={MONTHS.map(month => ({
                value: month,
                label: t(`common:months.${month}`),
              }))}
              selectedValue={info.monthsFinish}
              onValueChange={handleOnChangeSelect('monthsFinish')}
              style={styles.input}
            />
            <CustomPicker
              placeholder={t('years')}
              value={info.toYearFinish}
              options={yearsChoices.map(year => ({
                value: year,
                label: year,
              }))}
              selectedValue={info.yearsFinish}
              onValueChange={handleOnChangeSelect('yearsFinish')}
              style={styles.input}

            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder={t('placeholder.describe')}
              label={t('describe')}
              value={info.description}
              multiline
              onChange={handleOnChange('description')}
            />
          </View>
          <View >
            {/*<CustomButton onPress={() => alert('coming soon')} style={styles.button} invertColor>*/}
            {/*  {t('addExperiences')}*/}
            {/*</CustomButton>*/}
            <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
              {t('common:next')}
            </CustomButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvExperiencesInfo;