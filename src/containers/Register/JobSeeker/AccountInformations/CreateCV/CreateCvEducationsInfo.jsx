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
import CustomPicker from 'components/Picker/CustomPicker';
import EducationCard from 'components/Card/ExperienceCard';
import ErrorModal from '../../../../../components/Modal/ErrorModal';

//@todo put it in the database and do an endpoint to add a diploma
const DIPLOMAS = [
  {
    label: 'BEP',
    value: 'BEP',
  },
  {
    label: 'CAP',
    value: 'CAP',
  },
  {
    label: 'BAC',
    value: 'BAC',
  },
  {
    label: 'DEUG',
    value: 'DEUG',
  },
  {
    label: 'DEUST',
    value: 'DEUST',
  },
  {
    label: 'BTS',
    value: 'BTS',
  },
  {
    label: 'DUT',
    value: 'DUT',
  },
  {
    label: 'LICENCE',
    value: 'LICENCE',
  },
  {
    label: 'BUT',
    value: 'BUT',
  },
  {
    label: 'MASTER',
    value: 'MASTER',
  },
  {
    label: 'DOCTORAT',
    value: 'DOCTORAT',
  },
];

const EDUCATION_INFO = [
  'fieldOfStudy',
  'school',
  'city',
];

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

const CreateCvEducationsInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvEducationPage');
  const { find, create } = useStrapi();

  const [schoolActually, setSchoolActually] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [error, setError] = useState([{}, false]);
  const [displayToDate, setDisplayToDate] = useState(false);
  const [displayFromDate, setDisplayFromDate] = useState(false);
  const [info, setInfo] = useState({
    diploma: DIPLOMAS[0].value,
    ...EDUCATION_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
    currentSchool: schoolActually,
    from_date: fromDate,
    to_date: toDate,
  });
  const [save, setSave] = useState([]);

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const onChange = selectedValues => setInfo({ ...info, diploma: selectedValues });

  useEffect(async () => {
    setSave([]);
    const res = await find('educations/me');
    res?.map(value => setSave(current => [...current, {
      diploma: value?.title ?? '',
      city: value?.city ?? '',
      fieldOfStudy: value?.domain ?? '',
      school: value?.school ?? '',
      currentSchool: value?.current_school ?? false,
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

  useEffect(() => setInfo({ ...info, currentSchool: schoolActually }), [schoolActually]);

  const handleSubmit = async () => {
    try {
      Promise.all(save?.map(async info => await create('educations/addEducation', { info })));
      navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfoPage');
    } catch (e) {
      setError(e);
    }
  };

  const deleteEducation = education => async () => {
    const myArray = save;
    setSave([]);
    setLoading(true);
    const myIndex = myArray.indexOf(education);
    if (myIndex !== -1) {
      myArray.splice(myIndex, 1);
    }
    setSave(myArray);
    setLoading(false);
  };

  const handleSave = () => {
    setSave(current => [...current, info]);
    setSchoolActually(false);
    setInfo({
      diploma: DIPLOMAS[0].value,
      ...EDUCATION_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
      currentSchool: false,
      from_date: fromDate,
      to_date: toDate,
    });
  };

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
        <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <RequiredFields t={t} />
        <View style={styles.container}>
          {save?.map(experience => (
            <EducationCard
              t={t}
              key={experience?.id}
              company={experience.fieldOfStudy}
              title={experience.diploma}
              city={experience.school + ', ' + experience.city}
              longPressBottomModalProps={{
                title: t('whatDoYouWant'),
                buttons: [
                  {
                    text: t('onlyDelete'),
                    squared: true,
                    onPress: deleteEducation(experience),
                  },
                ],
              }}
              education
            />))}
          <CustomPicker
            t={t}
            style={styles.input}
            label={t('diploma')}
            options={DIPLOMAS}
            selectedValue={info.diploma}
            onValueChange={onChange}

          />
          {EDUCATION_INFO.map(key => (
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
          <CustomSwitch
            title={t('actuallySchool')}
            checked={schoolActually}
            onPress={() => setSchoolActually(!schoolActually)}
            style={styles.switch}
            textStyle={{ color: COLORS.DARK_GREY }}
          />
          <View>
            <CustomButton onPress={handleSave} style={styles.button} invertColor>
              {t('common:save')}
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

export default CreateCvEducationsInfo;