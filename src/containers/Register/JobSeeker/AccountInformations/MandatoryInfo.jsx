import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';
import CustomButton from 'components/Button/CustomButton';
import CustomMultiSlider from 'components/Slider/CustomSlider';


const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    marginBottom: 20,
  },
  title: {
    color: COLORS.DARK_GREY,
    fontWeight: 'bold',
    fontSize: 17,
    marginVertical: 10,
  },
  subtitle: {
    color: COLORS.GREY_08,
    fontSize: 15,
    marginBottom: 5,
  },
});

const MandatoryInfo = ({ navigation }) => {
  const { t } = useTranslation('accountMandatoryInfoPage');

  const contractsDesired = [
    'fullTime',
    'partTime',
    'permanentContract',
    'fixedTermContract',
    'interim',
    'independant',
    'civicService',
    'alternant',
    'internship',
  ];

  const hoursPeriod = [
    'mondayToFriday',
    'weekendAvailable',
    'weekendOnly',
  ];

  const hoursOther = [
    'holidays',
    'overtime',
  ];

  const hoursRolling = [
    'periodEightHours',
    'periodeTenHours',
    'periodeTwelveHours',
    'dayWork',
    'nightWork',
    'flexibleHours',
  ];

  const [info, setInfo] = useState({
    ...contractsDesired.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...hoursPeriod.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...hoursOther.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...hoursRolling.reduce((acc, k) => ({ ...acc, [k]: false }), {}),

    salary: [15000, 30000],
  });

  const handleChangeCheckbox = key => () =>
    setInfo({
      ...info,
      [key]: !info[key],
    });

  const handleChangeSlider = key => values =>
    setInfo({
      ...info,
      [key]: values,
    });

  const handleSubmit = () => {
    // TODO submit

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/ChoicePage');
  };

  return (
    <Layout
      type="wave"
      hideNavbar
      scrollable
    >
      <Header subtitle={t('subtitle')} helper={t('helper')} margin />
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>
            {t('contractsDesired')}
          </Text>
          {contractsDesired.map(key => (
            <CustomCheckbox
              key={key}
              title={t(`common:contracts.${key}`)}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
        </View>
        <View>
          <Text style={styles.title}>
            {t('workHoursDesired')}
          </Text>
          <Text style={styles.subtitle}>
            {t('hoursPeriod')}
          </Text>
          {hoursPeriod.map(key => (
            <CustomCheckbox
              key={key}
              title={t(`common:workHours.hoursPeriod.${key}`)}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
          <Text style={styles.subtitle}>
            {t('hoursOther')}
          </Text>
          {hoursOther.map(key => (
            <CustomCheckbox
              key={key}
              title={t(`common:workHours.hoursOther.${key}`)}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
          <Text style={styles.subtitle}>
            {t('hoursRolling')}
          </Text>
          {hoursRolling.map(key => (
            <CustomCheckbox
              key={key}
              title={t(`common:workHours.hoursRolling.${key}`)}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
        </View>
        <View>
          <Text style={styles.title}>
            {t('salaryDesired')}
          </Text>
          <Text style={styles.subtitle}>
            {t('salaryDetails')}
          </Text>
          <CustomMultiSlider
            onChange={handleChangeSlider('salary')}
            values={info.salary}
            minValue={4000}
            maxValue={100000}
            displayValues
            displayValuesFormat="abbreviateNumber"
            displaySuffixValues={t('common:moneySymbol')}
          />
        </View>
        <CustomButton onPress={handleSubmit} style={{ marginTop: 30 }}>
          {t('common:continue')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default MandatoryInfo;