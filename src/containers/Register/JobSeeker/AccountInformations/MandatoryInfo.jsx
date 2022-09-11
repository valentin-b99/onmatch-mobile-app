import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';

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
  const [contractsDesired, setContractsDesired] = useState([]);
  const [hours, setHours] = useState([]);
  const [info, setInfo] = useState({
    jobWorkHours: {},
    jobContracts: {},
    salary: [15000, 30000],
  });

  const { find, findOne, create, getUser, delete:del } = useStrapi();
  const currentUser = getUser();

  useEffect(async () => {
    try {
      const jobWorkHourList = await find('/jobs/work-hours');
      const jobContractsList = await find('/jobs/contracts');
      const jobSeeker = await findOne('/job-seekers/me');
      const UserJobContracts = jobSeeker.jobContracts;
      const UserJobWorkHours = jobSeeker.jobWorkHours;
      const jobContracts
        = UserJobContracts?.reduce((a, v) => ({ ...a, [v?.jobContract?.name]: [true, v?.jobContract?.id] }), {});
      const jobWorkHours
        = UserJobWorkHours?.reduce((a, v) => ({ ...a, [v?.jobWorkHour?.name]: [true, v?.jobWorkHour?.id] }), {});
      setInfo({ ...info, jobContracts: jobContracts, jobWorkHours: jobWorkHours });
      setContractsDesired(jobContractsList);
      setHours(jobWorkHourList);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleChangeCheckbox = (key, name) => () =>
    setInfo({
      ...info,
      [name]: {
        ...info[name],
        [key.name]: [!info[name][key.name]?.[0], key.id],
      },
    });

  const handleChangeSlider = key => values =>
    setInfo({
      ...info,
      [key]: values,
    });

  const handleSubmit = async () => {
    try {
      await del('/user-has-job-work-hours');
      await del('/user-has-job-contracts');
      //@todo improve this if
      Object.entries(info.jobContracts).map(async contract => {
        if (contract[0] !== 'undefined' && contract[1][0] === true)
          await create('user-has-job-contracts', { jobContractsId: contract[1][1] });
      });
      //@todo improve this if
      Object.entries(info.jobWorkHours).map(async workHour => {
        if (workHour[0] !== 'undefined' && workHour[1][0] === true)
          await create('user-has-job-work-hours', { jobWorkHoursId: workHour[1][1] });
      });
      await create('job-seeker-informations', { user: currentUser.id });
      navigation.navigate('JobSeeker/AccountInformations/CreateCV/ChoicePage');
    } catch (e) {
      console.error(e);
    }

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
          {contractsDesired.map(value => (
            <CustomCheckbox
              key={value.id}
              title={t(`common:contracts.${value.name}`)}
              checked={info.jobContracts[value.name]?.[0]}
              onPress={handleChangeCheckbox(value, 'jobContracts')}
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
          {hours?.map(key => (
            <CustomCheckbox
              key={key.id}
              title={t(`common:workHours.${key.name}`)}
              checked={info.jobWorkHours[key.name]?.[0]}
              onPress={handleChangeCheckbox(key, 'jobWorkHours')}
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