import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';
import Colors from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';
import CustomMultiSlider from 'components/Slider/CustomSlider';
import CustomButton from 'components/Button/CustomButton';
import CustomPickerMultiple from 'components/Picker/CustomPickerMultiple';
import RequiredFields from '../../components/Text/RequiredFields';
import ErrorModal from '../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    paddingBottom: 50,
  },
  mandatoryFields: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  title: {
    fontWeight: 'bold',
    marginTop: 25,
  },
});

const NewOffer = ({ navigation }) => {
  const { t } = useTranslation('newOfferPage');
  const { getUser, getUrl, find, create } = useStrapi();
  const [contractsDesired, setContractsDesired] = useState([]);
  const container = useContainerDimensions();
  const [skills, setSkills] = useState(null);
  const [error, setError] = useState([{}, false]);
  const [mySkills, setMySkills] = useState([]);
  const currentUser = getUser();

  useEffect(async () => {
    try {
      const jobContracts = await find('/job-contracts');
      const skills = await find('/skills');
      let tabSkills = [];
      skills.map(skill => {
        tabSkills.push({
          id: skill.id,
          item: skill.name,
        });
      });
      setSkills(tabSkills);
      setContractsDesired(jobContracts);
    } catch (e) {
      setError(e);
    }
  }, []);


  const [info, setInfo] = useState({
    ...contractsDesired?.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    title: '',
    description: '',
    questions1: '',
    questions2: '',
    questions3: '',
    skills: [],
    salary: [15000, 30000],
  });

  const handleChangeCheckbox = key => () => {
    setInfo({
      ...info,
      [key]: !info[key],
    });
  };

  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });
  const handleOnSkillChange = key => {
    setMySkills(key);
    setInfo({ ...info, skills: Object.values(key) });
  };

  const handleChangeSlider = key => values => {
    setInfo({
      ...info,
      [key]: values,
    });
  };

  const handleSubmit = async () => {
    const req = {
      job_offer: {
        title: info.title,
        description: info.description,
        educations_required: '',
        experiences_required: '',
      },
      job_contracts: [
        {
          job_contract: 1, //@TODO WTF ????
        },
      ],
      position_takings: [],
      job_salaries: [],
      skills: info.skills,
      questions: [
        {
          text: info?.questions1 || 'Présentez-vous',
        },
        {
          text: info?.questions2 || 'Quels sont vos atouts ?',
        },
        {
          text: info?.questions3 || 'Pourquoi nous ?',
        },
        //@todo add as many as question that user want with a limit
      ],
    };

    try {
      await create('/recruiter/job-offers', req);
      navigation.navigate('HomePage');
    } catch (e) {
      setError(e);
    }
  };

  return (
    <Layout type="wave" medium backButton avatar={getUrl(currentUser?.avatar?.[0]?.url)} scrollable>
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <Header subtitle={t('jobOffer')} helper={t('postJobOffer')} />
      {/* @todo remove this height */}
      <View style={[styles.container, { height: 1350 }]} onLayout={container.handleOnLayout}>
        <View style={styles.mandatoryFields}>
          <RequiredFields t={t} />
        </View>
        <CustomInput
          type="text"
          label={t('title')}
          placeholder={t('title')}
          value={info.title}
          onChange={handleOnChange('title')}
          required
          t={t}
        />
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>{t('type')}</Text>
          <Text style={{ color: Colors.RED }}>*</Text>
        </View>
        {contractsDesired?.map(value => (
          <CustomCheckbox
            key={value?.id}
            title={t(`common:contracts.${value?.name}`)}
            checked={info[value?.name]}
            onPress={handleChangeCheckbox(value?.name)}
          />
        ))}
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>{t('salary')}</Text>
          <Text style={{ color: Colors.RED }}>*</Text>
        </View>
        <CustomMultiSlider values={info.salary} onChange={handleChangeSlider} minValue={15000} maxValue={30000} />
        {skills && <CustomPickerMultiple
          t={t}
          label={t('competences')}
          options={skills}
          selectedValues={mySkills}
          onValueChange={handleOnSkillChange}
        />}
        <CustomInput
          type="text"
          style={{ marginTop: 25 }}
          label={t('description')}
          placeholder={t('descriptionPlaceholder')}
          multiline
          t={t}
          value={info.description}
          onChange={handleOnChange('description')}
          required
        />
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>
            {t('preInterView')}
            {' '}
          </Text>
          <Text style={{ color: Colors.RED }}>*</Text>
        </View>
        <CustomInput
          type="text"
          label={t('question1')}
          placeholder={t('question1Placeholder')}
          value={info.questions1}
          onChange={handleOnChange('questions1')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label={t('question2')}
          placeholder={t('question2Placeholder')}
          style={{ marginTop: 25 }}
          value={info.questions2}
          onChange={handleOnChange('questions2')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label={t('question3')}
          placeholder={t('question3Placeholder')}
          style={{ marginTop: 25, marginBottom: 25 }}
          value={info.questions3}
          onChange={handleOnChange('questions3')}
          required
          t={t}
        />
        <CustomButton
          // TODO: ameliorer le margin
          onPress={handleSubmit}>
          {t('button')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default NewOffer;