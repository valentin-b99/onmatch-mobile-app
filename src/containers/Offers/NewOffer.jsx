import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';
import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import TitleText from 'components/Text/TitleText';
import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';
import CustomMultiSlider from 'components/Slider/CustomSlider';
import CustomButton from 'components/Button/CustomButton';
import RequiredFields from 'components/Text/RequiredFields';
import CustomTouchableOpacity from '../../components/TouchableOpacity/CustomTouchableOpacity';
import SkillCard from '../../components/Card/SkillCard';
import HelperText from '../../components/Text/HelperText';
import CustomPicker from '../../components/Picker/CustomPicker';
import CustomBottomModal from '../../components/Modal/CustomBottomModal';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.18,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginTop: 20,
  },
});

// TODO Finish
const NewOffer = ({ navigation }) => {
  const { t } = useTranslation('newOfferPage');
  const { getUser, getFileUrl, find, create } = useStrapi();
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
    jobOfferQuestions: [{
      text: 'Présentez-vous',
    }, {
      text: 'Quels sont vos atouts ?',
    }, {
      text: 'Pourquoi vous ?',
    }],
  });
  const [jobOfferError, setJobOfferError] = useState([]);
  const [jobContracts, setJobContracts] = useState([]);
  const [jobPositionTakings, setJobPositionTakings] = useState([]);
  const [skills, setSkills] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [userSkillEdition, setUserSkillEdition] = useState(null);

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

  const pickerItems = skills
    .filter(skill => !userSkills.some(us => us.id === skill.id))
    .map(skill => ({
      label: t(`common:skills.${skill.name}`).replace('skills.', ''),
      value: skill.id,
      icon: () => <Image source={{ uri: getFileUrl(skill.icon, 'skill') }} style={{ width: 30, height: 30 }} />,
    }));

  const handleOnSelectSkill = item => setUserSkills([...userSkills, skills.find(skill => skill.id === item.value)]);

  const handleEditSkill = skill => () => setUserSkillEdition(skill);

  const handleCloseBottomModal = () => setUserSkillEdition(null);

  const handleDeleteUserSkill = () => {
    setUserSkills(userSkills.filter(us => us.id !== userSkillEdition.id));
    setUserSkillEdition(null);
  };

  const handleSubmit = async () => {
    create('/recruiters/job-offers', {
      jobOffer: {
        description: jobOffer.description,
        title: jobOffer.title,
        educationsRequired: jobOffer.educationsRequired,
        experiencesRequired: jobOffer.experiencesRequired,
      },
      jobSalary: jobOffer.jobSalary,
      jobOfferQuestions: [{
        text: 'Présentez-vous',
      }, {
        text: 'Quels sont vos atouts ?',
      }, {
        text: 'Pourquoi vous ?',
      }], //@todo put question 1 2 3
      jobContracts: jobOffer.jobContracts,
      jobPositionTakings: jobOffer.jobPositionTakings,
      skills: userSkills,
    })
      .then(() => {
        navigation.navigate('HomePage');
      });
  };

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
        style={[styles.container, { height: '100%', marginBottom: 70 }]}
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
          value={jobOffer.experiencesRequired}
          onChange={handleOnChange('experiencesRequired')}
          required
          t={t}
        />
        <View style={{ marginBottom: 20 }}>
          <View>
            <View style={styles.skills}>
              {userSkills.map(skill => (
                <CustomTouchableOpacity key={skill.id} onPress={handleEditSkill(skill)}>
                  <SkillCard
                    img={getFileUrl(skill.icon, 'skill')}
                    title={t(`common:skills.${skill.name}`).replace('skills.', '')}
                  />
                </CustomTouchableOpacity>
              ))}
            </View>
            {!userSkills.length && (
              <HelperText grey style={{ marginBottom: 20 }}>{t('createCvSkillsPage:onSkillNeededAtLeast')}</HelperText>
            )}
            <CustomPicker
              placeholder={t('createCvSkillsPage:addSkill')}
              items={pickerItems}
              onSelectItem={handleOnSelectSkill}
              searchable
              dropDownContainerStyle={{ backgroundColor: '#fff' }}
            />
          </View>
          <CustomBottomModal
            t={t}
            title={t('createCvSkillsPage:whatDoYouWant', { skill: t(`common:skills.${userSkillEdition?.name}`).replace('skills.', '') })}
            buttons={[
              {
                text: t('common:delete'),
                squared: true,
                onPress: handleDeleteUserSkill,
              },
            ]}
            onCancelPress={handleCloseBottomModal}
            isVisible={!!userSkillEdition}
          />
        </View>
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
            title={t(`common:jobPositionTakings.${jobPositionTaking.name}`)}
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
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>
            {t('preInterView')}
            {' '}
          </Text>
          <Text style={{ color: COLORS.RED }}>*</Text>
        </View>
        <CustomInput
          type="text"
          label={t('question1')}
          placeholder={t('question1Placeholder')}
          value={jobOffer.questions1}
          onChange={handleOnChange('jobOfferQuestions')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label={t('question2')}
          placeholder={t('question2Placeholder')}
          style={{ marginTop: 25 }}
          value={jobOffer.questions2}
          onChange={handleOnChange('questions2')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label={t('question3')}
          placeholder={t('question3Placeholder')}
          style={{ marginTop: 25, marginBottom: 25 }}
          value={jobOffer.questions3}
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