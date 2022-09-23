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
import ErrorModal from '../../../../components/Modal/ErrorModal';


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
  const [error, setError] = useState([{}, false]);
  const [info, setInfo] = useState({
    jobWorkHours: {},
    jobContracts: {},
    salary: [15000, 30000],
  });

  const { find, create, getUser, delete:del } = useStrapi();
  const currentUser = getUser();

  useEffect(async () => {
    try {
      const jobWorkHourList = await find('/job-work-hours');
      const jobContractsList = await find('/job-contracts');
      const UserJobContracts = await find('/user-has-job-contracts/me');
      const UserJobWorkHours = await find('/user-has-job-work-hours/me');
      const jobContracts
        = UserJobContracts?.reduce((a, v) => ({ ...a, [v?.job_contract?.name]: [true, v?.job_contract?.id] }), {});
      const jobWorkHours
        = UserJobWorkHours?.reduce((a, v) => ({ ...a, [v?.job_work_hour?.name]: [true, v?.job_work_hour?.id] }), {});
      setInfo({ ...info, jobContracts: jobContracts, jobWorkHours: jobWorkHours });
      setContractsDesired(jobContractsList);
      setHours(jobWorkHourList);
    } catch (e) {
      setError(e);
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
      setError(e);
    }

  };

  return (
    <Layout
      type="wave"
      hideNavbar
      scrollable
    >
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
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