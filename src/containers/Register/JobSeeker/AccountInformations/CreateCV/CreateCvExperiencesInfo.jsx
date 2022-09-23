import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import DateTimePicker from '@react-native-community/datetimepicker';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import ExperienceCard from 'components/Card/ExperienceCard';
import ErrorModal from '../../../../../components/Modal/ErrorModal';

const EXPERIENCES_INFO = [
  'titleOfFormation',
  'company',
  'city',
];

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
});

const CreateCvExperiencesInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvExperiencesPage');
  const { find, create } = useStrapi();

  const [displayFromDate, setDisplayFromDate] = useState(false);
  const [displayToDate, setDisplayToDate] = useState(false);
  const [fromDate, setFromDate] = useState(new Date());
  const [error, setError] = useState([{}, false]);
  const [toDate, setToDate] = useState(new Date());
  const [info, setInfo] = useState({
    description: '',
    ...EXPERIENCES_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
    from_date: fromDate,
    to_date: toDate,
  });
  const [save, setSave] = useState([]);

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  useEffect(async () => {
    setSave([]);
    const res = await find('experiences/me');
    res?.map(value => setSave(current => [...current, {
      description: value?.description ?? '',
      city: value?.city ?? '',
      company: value?.company ?? '',
      titleOfFormation: value?.title ?? '',
      from_date: value?.from_date ?? new Date(),
      to_date: value?.to_date ?? new Date(),
    }]));
  }, []);

  const onToDateChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setDisplayToDate(false);
    if (currentDate) {
      setToDate(currentDate);
      setInfo({
        ...info,
        to_date: currentDate,
      });
    }
  };

  const onFromDateChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setDisplayFromDate(false);
    if (currentDate) {
      setFromDate(currentDate);
      setInfo({
        ...info,
        from_date: currentDate,
      });
    }
  };

  const deleteExperience = experience => async () => {
    const myArray = save;
    setSave([]);
    const myIndex = myArray.indexOf(experience);
    if (myIndex !== -1) {
      myArray.splice(myIndex, 1);
    }
    setSave(myArray);
  };

  const handleSave = () => {
    setSave(current => [...current, info]);
    setInfo({
      description: '',
      ...EXPERIENCES_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
      from_date: fromDate,
      to_date: toDate,
    });
  };

  const handleSubmit = async () => {
    try {
      Promise.all(save?.map(async info => await create('experiences/addExperience', { info })));
      navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfoPage');
    } catch (e) {
      setError(e);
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
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          {save?.map(experience => (
            <ExperienceCard
              t={t}
              key={experience.id}
              avatar={experience.avatar}
              company={experience.company}
              title={experience.titleOfFormation}
              city={experience.city}
              education
              longPressBottomModalProps={{
                title: t('whatDoYouWant'),
                buttons: [
                  {
                    text: t('onlyDelete'),
                    squared: true,
                    onPress: deleteExperience(experience),
                  },
                ],
              }}
            />
          ))}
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
          <CustomButton onPress={() => setDisplayFromDate(!displayFromDate)} squared>De:</CustomButton>
          {displayFromDate && <DateTimePicker
            value={fromDate}
            testID="dateTimePicker"
            onChange={onFromDateChange}
          />}
          <Text>{fromDate && fromDate.toLocaleString()}</Text>
          <CustomButton onPress={() => setDisplayToDate(!displayToDate)} squared>A:</CustomButton>
          {displayToDate && <DateTimePicker
            value={toDate}
            testID="dateTimePicker"
            onChange={onToDateChange}
          />}
          <Text>{toDate && toDate.toLocaleString()}</Text>
          <View style={[styles.input, { marginTop: 30 }]}>
            <CustomInput
              placeholder={t('placeholder.describe')}
              label={t('describe')}
              value={info.description}
              multiline
              onChange={handleOnChange('description')}
            />
          </View>
          <View >
            <CustomButton onPress={handleSave} style={styles.button} invertColor>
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