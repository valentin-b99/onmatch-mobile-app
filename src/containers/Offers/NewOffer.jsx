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
import WINDOW from '../../constants/window';
import TitleText from '../../components/Text/TitleText';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.18,
  },
});

// TODO Finish
const NewOffer = ({ navigation }) => {
  const { t } = useTranslation('newOfferPage');
  const { getUser, getFileUrl, find, findOne, create } = useStrapi();
  const container = useContainerDimensions();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [jobOffer, setJobOffer] = useState({
    title: '',
    description: '',
    educationsRequired: '',
    experiencesRequired: '',
    jobContracts: [],
    jobPositionTakings: [],
    jobSalary: [15000, 30000],
    skills: [],
    jobOfferQuestions: [],
  });
  const [jobOfferError, setJobOfferError] = useState([]);
  const [jobContracts, setJobContracts] = useState([]);
  const [jobPositionTakings, setJobPositionTakings] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(async () => {
    setLoading(true);
    const _jobContracts = await find('/jobs/contracts');
    setJobContracts(_jobContracts);
    const _jobPositionTakings = await find('/jobs/position-takings');
    setJobPositionTakings(_jobPositionTakings);
    const _skills = await find('/skills');
    setSkills(_skills);
    setLoading(false);
  }, []);

  const handleOnChange = key => e => {
    setJobOffer({ ...jobOffer, [key]: e.nativeEvent.text });
    setJobOfferError(jobOfferError.filter(joe => joe !== key));
  };

  const handleChangeCheckbox = (key, item) => () => {
    setJobOffer({
      ...jobOffer,
      [key]: jobOffer[key].some(jok => jok.id === item.id)
        ? jobOffer[key].filter(jok => jok.id !== item.id)
        : [...jobOffer[key], item],
    });
  };

  const handleChangeSalary = values => setJobOffer({
    ...jobOffer,
    jobSalary: values,
  });

  return (
    <Layout
      type="wave"
      medium
      backButton
      avatar={getFileUrl(currentUser?.avatar, 'avatar')}
      onPressAvatar={() => navigation.navigate('ProfilePage')}
      scrollable
      loading={loading}
    >
      <Header subtitle={t('subtitle')} helper={t('helper')} />
      <View
        style={[styles.container, { height: container.height }]}
        onLayout={container.handleOnLayout}
      >
        <RequiredFields t={t} />
        <CustomInput
          type="text"
          label={t('title')}
          placeholder={t('placeholders.title')}
          value={jobOffer.title}
          onChange={handleOnChange('title')}
          required
          t={t}
          error={jobOfferError.some(joe => joe === 'title') && t('common:thisFieldIsRequired')}
        />
        <CustomInput
          type="text"
          label={t('description')}
          placeholder={t('placeholders.description')}
          value={jobOffer.description}
          onChange={handleOnChange('description')}
          required
          t={t}
          error={jobOfferError.some(joe => joe === 'description') && t('common:thisFieldIsRequired')}
        />
        <CustomInput
          type="text"
          label={t('educationsRequired')}
          placeholder={t('placeholders.educationsRequired')}
          value={jobOffer.educationsRequired}
          onChange={handleOnChange('educationsRequired')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label={t('experiencesRequired')}
          placeholder={t('placeholders.experiencesRequired')}
          value={jobOffer.educationsRequired}
          onChange={handleOnChange('experiencesRequired')}
          required
          t={t}
        />
        <TitleText>{t('jobContracts')}</TitleText>
        {jobContracts.map(jobContract => (
          <CustomCheckbox
            key={jobContract.id}
            title={t(`common:contracts.${jobContract.name}`)}
            checked={jobOffer.jobContracts.some(jc => jc.id === jobContract.id)}
            onPress={handleChangeCheckbox('jobContracts', jobContract)}
          />
        ))}
        <TitleText>{t('jobPositionTakings')}</TitleText>
        {jobPositionTakings.map(jobPositionTaking => (
          <CustomCheckbox
            key={jobPositionTaking.id}
            title={t(`common:positionTakings.${jobPositionTaking.name}`)}
            checked={jobOffer.jobPositionTakings.some(jpt => jpt.id === jobPositionTaking.id)}
            onPress={handleChangeCheckbox('jobPositionTakings', jobPositionTaking)}
          />
        ))}
        <TitleText>{t('salary')}</TitleText>
        <CustomMultiSlider
          onChange={handleChangeSalary}
          values={jobOffer.jobSalary}
          minValue={4000}
          maxValue={100000}
          displayValues
          displayValuesFormat="abbreviateNumber"
          displaySuffixValues={t('common:moneySymbol')}
        />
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