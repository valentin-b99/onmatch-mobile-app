import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';
import CustomButton from 'components/Button/CustomButton';
import CustomMultiSlider from 'components/Slider/CustomSlider';
import TitleText from 'components/Text/TitleText';
import RequiredFields from 'components/Text/RequiredFields';


const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  category: {
    marginTop: 30,
  },
  subtitle: {
    color: COLORS.GREY_08,
    fontSize: 15,
    marginTop: 5,
  },
});

const JobResearchInformation = ({ navigation }) => {
  const { t } = useTranslation('jobResearchInformationPage');
  const { find, getUser, update, updateUser } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [jobContracts, setJobContracts] = useState([]);
  const [userJobContracts, setUserJobContracts] = useState(currentUser.jobContracts);
  const [jobWorkHours, setJobWorkHours] = useState([]);
  const [jobWorkHoursCategories, setJobWorkHoursCategories] = useState([]);
  const [userJobWorkHours, setUserJobWorkHours] = useState(currentUser.jobWorkHours);
  const [userSalary, setUserSalary] = useState(currentUser.jobSeekerSalary ?? [15000, 30000]);

  useEffect(async () => {
    setLoading(true);
    const _jobContracts = await find('/jobs/contracts');
    setJobContracts(_jobContracts);
    const _jobWorkHours = await find('/jobs/work-hours');
    setJobWorkHours(_jobWorkHours);
    setJobWorkHoursCategories(_jobWorkHours.reduce((acc, jobWorkHour) => {
      if (!acc.some(category => category === jobWorkHour.category)) {
        return [...acc, jobWorkHour.category];
      }
      return acc;
    }, []));
    setLoading(false);
  }, []);

  const handleChangeJobContract = jobContract => () => {
    setUserJobContracts(
      userJobContracts.some(ujc => ujc.id === jobContract.id)
        ? userJobContracts.filter(ujc => ujc.id !== jobContract.id)
        : [...userJobContracts, jobContract]
    );
  };

  const handleChangeJobWorkHour = jobWorkHour => () => {
    setUserJobWorkHours(
      userJobWorkHours.some(ujwh => ujwh.id === jobWorkHour.id)
        ? userJobWorkHours.filter(ujwh => ujwh.id !== jobWorkHour.id)
        : [...userJobWorkHours, jobWorkHour]
    );
  };

  const handleChangeSalary = values => setUserSalary(values);

  const handleSubmit = async () => {
    setLoading(true);
    const newUserData = await update('/job-seekers/me', {
      jobContracts: userJobContracts.map(jc => jc.id),
      jobWorkHours: userJobWorkHours.map(jwh => jwh.id),
      jobSeekerSalary: {
        min: userSalary[0],
        max: userSalary[1],
      },
    });
    await updateUser({
      jobContracts: newUserData.jobContracts,
      jobWorkHours: newUserData.jobWorkHours,
      jobSeekerSalary: newUserData.jobSeekerSalary,
    });
    setLoading(false);
    navigation.navigate('HomePage');
  };

  return (
    <Layout
      type="wave"
      small
      hideNavbar
      backButton={() => navigation.navigate('JobSeeker/CreateCV/CreateCvSkillsPage')}
      scrollable
      loading={loading}
    >
      <Header subtitle={t('subtitle')} helper={t('helper')} />
      <View style={styles.container}>
        <RequiredFields t={t} />
        <View>
          <TitleText>
            {t('contractsDesired')}
            <Text style={{ color: COLORS.RED }}>&nbsp;*</Text>
          </TitleText>
          {jobContracts.map(jobContract => (
            <CustomCheckbox
              key={jobContract.id}
              title={t(`common:contracts.${jobContract.name}`)}
              checked={userJobContracts.some(jc => jc.id === jobContract.id)}
              onPress={handleChangeJobContract(jobContract)}
            />
          ))}
        </View>
        <View style={styles.category}>
          <TitleText>
            {t('workHoursDesired')}
            <Text style={{ color: COLORS.RED }}>&nbsp;*</Text>
          </TitleText>
          {jobWorkHoursCategories.map(jobWorkHoursCategory => (
            <View key={jobWorkHoursCategory}>
              <Text style={styles.subtitle}>
                {t(`workHoursDesiredCategories.${jobWorkHoursCategory}`)}
              </Text>
              {jobWorkHours.filter(jwh => jwh.category === jobWorkHoursCategory).map(jobWorkHour => (
                <CustomCheckbox
                  key={jobWorkHour.id}
                  title={t(`common:workHours.${jobWorkHour.name}`)}
                  checked={userJobWorkHours.some(jc => jc.id === jobWorkHour.id)}
                  onPress={handleChangeJobWorkHour(jobWorkHour)}
                />
              ))}
            </View>
          ))}
        </View>
        <View style={styles.category}>
          <TitleText>
            {t('salaryDesired')}
            <Text style={{ color: COLORS.RED }}>&nbsp;*</Text>
          </TitleText>
          <Text style={[styles.subtitle, { marginTop: 0 }]}>
            {t('salaryDetails')}
          </Text>
          <CustomMultiSlider
            onChange={handleChangeSalary}
            values={userSalary}
            minValue={4000}
            maxValue={100000}
            displayValues
            displayValuesFormat="abbreviateNumber"
            displaySuffixValues={t('common:moneySymbol')}
          />
        </View>
        <CustomButton
          onPress={handleSubmit}
          disabled={!userJobContracts.length || !userJobWorkHours.length}
          style={{ marginTop: 30, marginBottom: 20 }}
        >
          {t('common:save')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default JobResearchInformation;