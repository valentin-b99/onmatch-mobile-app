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
    marginBottom: 15,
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

const INPUTS_REQUIRED = [
  'title',
  'school',
  'domain',
  'city',
  'country',
  'fromDate',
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
    isCurrent: false,
  });
  const [educationError, setEducationError] = useState([]);

  const handleOnChangeTextInput = key => e => {
    setEducation({ ...education, [key]: e.nativeEvent.text });
    setEducationError(educationError.filter(ee => ee !== key));
  };

  const handleOnChangeDate = key => date => {
    setEducation({ ...education, [key]: date });
    setEducationError(educationError.filter(ee => ee !== key));
  };

  const handleSubmit = async () => {
    setLoading(true);

    const hasError = INPUTS_REQUIRED.filter(ui => {
      if (!education[ui]) {
        setEducationError(ee => [...ee, ui]);
        return true;
      }
      return false;
    });

    const toDateHasError = !education.isCurrent && !education.toDate;
    if (toDateHasError) {
      setEducationError(ee => [...ee, 'toDate']);
    }

    if (hasError.length || toDateHasError) {
      setLoading(false);
      return;
    }

    await create('/job-seekers/educations', {
      ...education,
      toDate: education.isCurrent ? null : education.toDate,
    });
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
              containerStyle={styles.input}
              t={t}
              required
              error={educationError.some(ee => ee === key) && t('common:thisFieldIsRequired')}
            />
          ))}
          <CustomInput
            type="date"
            label={t('fromDate')}
            value={education.fromDate}
            onChange={handleOnChangeDate('fromDate')}
            containerStyle={styles.input}
            t={t}
            required
            error={educationError.some(ee => ee === 'fromDate') && t('common:thisFieldIsRequired')}
          />
          <CustomSwitch
            title={t('isCurrent')}
            checked={education.isCurrent}
            onPress={() => setEducation({ ...education, isCurrent: !education.isCurrent })}
            style={styles.switch}
            textStyle={{ color: COLORS.DARK_GREY }}
          />
          <CustomInput
            type="date"
            label={t('toDate')}
            value={education.toDate}
            onChange={handleOnChangeDate('toDate')}
            containerStyle={styles.input}
            t={t}
            placeholder={education.isCurrent && t('common:today')}
            disabled={education.isCurrent}
            error={!education.isCurrent
              && educationError.some(ee => ee === 'toDate')
              && t('common:thisFieldIsRequired')
            }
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