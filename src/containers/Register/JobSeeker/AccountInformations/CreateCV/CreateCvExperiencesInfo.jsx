import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import moment from 'moment';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import FormationCard from 'components/Card/FormationCard';
import CustomPicker from 'components/Picker/CustomPicker';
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

const start = moment('2000', 'YYYY');
const end = moment().format('YYYY');
const current = start.clone();
const YEARS = [];

while (current.isSameOrBefore(end)) {
  YEARS.push(current.format('YYYY'));
  current.add(1, 'year');
}

// TODO: add api for login
const CreateCvExperiencesInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvExperiencesPage');

  const [shouldShow, setShouldShow] = useState(false);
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
    ...EXPERIENCES_INFO.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
  });
  const [formationCard] = useState([{}]);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });
  const handleOnChangeSelect = key => selectedValues => setInfo({ ...info, [key]: selectedValues });

  const handleSubmit = () => {
    // TODO upload

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfo');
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
          <RequiredFields />
          {shouldShow ? formationCard.map(key => {
            return (
              <FormationCard
                t={t}
                key={key}
                avatar="https://www.mecagine.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg"
                enterprise="Thales"
                poste="Développeur"
                city="Marseille"
                longPressBottomModalProps={{
                  t:{ t },
                  title: t('whatDoYouWant'),
                  buttons: [{
                    text: t('onlyDelete'),
                    squared: true,
                    onPress: () => { setShouldShow(!shouldShow) },
                  }, {
                    text: t('deleteAndSignal'),
                    invertColor: true,
                  }],
                }
                }
              />
            );
          }) : (
            <ActivityIndicator style={{ top: WINDOW.height * 0.25 }} />
          )}
          {EXPERIENCES_INFO.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`placeholder.${key}`)}
              label={t(`createCvExperiencesPage:${key}`)}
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
              options={YEARS.map(year => ({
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
              options={YEARS.map(year => ({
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
              onChange={handleOnChange('description')}
            />
          </View>
          <View >
            <CustomButton onPress={() => setShouldShow(!shouldShow)} style={styles.button} invertColor>
              {t('addExperiences')}
            </CustomButton>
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