import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomSwitch from 'components/Checkbox/CustomSwitch';
import CustomPickerMultiple from 'components/Picker/CustomPickerMultiple';
import { useStrapi } from '../../../../../hooks/strapi';
import CustomPicker from '../../../../../components/Picker/CustomPicker';

const DIPLOMAS = [
  {
    label: 'BAC + 1',
    value: 'BAC + 1',
  },
  {
    label: 'BTS',
    value: 'BTS',
  },
  {
    label: 'BAC + 5',
    value: 'BAC + 5',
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
});

// TODO: add api for login
const CreateCvEducationsInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvEducationPage');
  const { request } = useStrapi();

  const [schoolActually, setSchoolActually] = useState(false);
  const [info, setInfo] = useState({
    diploma: '',
    ...EDUCATION_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
    currentSchool: schoolActually,
  });

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const onChange = selectedValues => setInfo({ ...info, diploma: selectedValues });

  useEffect(async () => {
    const res = await request('GET', 'educations/me');
    setInfo({
      ...info,
      diploma: res?.title ?? '',
      city: res?.city ?? '',
      fieldOfStudy: res?.domain ?? '',
      school: res?.school ?? '',
      currentSchool: res?.current_school ?? false,
    });
    setSchoolActually(res?.current_school ?? false);
  }, []);

  useEffect(() => setInfo({ ...info, currentSchool: schoolActually }), [schoolActually]);


  const handleSubmit = async () => {
    try {
      await request('POST', 'educations/addEducation',{ data: { info } });
      navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfoPage');
    } catch (e) {
      console.error(e);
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
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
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
          <CustomSwitch
            title={t('actuallySchool')}
            checked={schoolActually}
            onPress={() => setSchoolActually(!schoolActually)}
            style={styles.switch}
            textStyle={{ color: COLORS.DARK_GREY }}
          />
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvEducationsInfo;