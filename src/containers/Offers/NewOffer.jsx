import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Text, View, StyleSheet, Image, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { AnySizeDragSortableView } from 'react-native-drag-sort';

import { useStrapi } from 'hooks/strapi';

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
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import SkillCard from 'components/Card/SkillCard';
import HelperText from 'components/Text/HelperText';
import CustomPicker from 'components/Picker/CustomPicker';
import CustomBottomModal from 'components/Modal/CustomBottomModal';
import CustomModal from 'components/Modal/CustomModal';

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
  skillCardWrapper: {
    paddingVertical: 5,
    paddingHorizontal: 2,
    borderRadius: 4,
  },
  itemMoved: {
    opacity: 0.8,
    borderRadius: 4,
  },
  inputText: {
    marginBottom: 15,
  },
  checkBoxListTitle: {
    marginTop: 20,
  },
  validateButton: {
    marginTop: 50,
  },
});

const NewOffer = ({ navigation }) => {
  const { t } = useTranslation('newOfferPage');
  const { getUser, getFileUrl, find, create } = useStrapi();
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
    jobOfferQuestions: [
      { uuid: uuidv4(), text: t('defaultQuestion.1') },
      { uuid: uuidv4(), text: t('defaultQuestion.2') },
      { uuid: uuidv4(), text: t('defaultQuestion.3') },
    ],
  });
  const [jobOfferError, setJobOfferError] = useState([]);
  const [jobContracts, setJobContracts] = useState([]);
  const [jobPositionTakings, setJobPositionTakings] = useState([]);
  const [skills, setSkills] = useState([]);
  const [jobOfferSkills, setJobOfferSkills] = useState([]);
  const [jobOfferSkillEdition, setJobOfferSkillEdition] = useState(null);
  const [jobOfferSkillLevelEdition, setJobOfferSkillLevelEdition] = useState(null);
  const [scrollEnabled, setScrollEnabled] = useState(true);
  const [isMovingJobOfferSkill, setIsMovingJobOfferSkill] = useState(false);

  const sortableViewRef = useRef();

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

  const handleOnChange = (key, index = null) => e => {
    if (index !== null) {
      const keyArrayCopy = [...jobOffer[key]];
      keyArrayCopy[index] = { text: e.nativeEvent.text };

      setJobOffer({
        ...jobOffer,
        [key]: keyArrayCopy,
      });
    } else {
      setJobOffer({ ...jobOffer, [key]: e.nativeEvent.text });
    }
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

  const pickerItems = useMemo(() => skills
    .filter(skill => !jobOfferSkills.some(us => us.id === skill.id))
    .map(skill => ({
      label: t(`common:skills.${skill.name}`).replace('skills.', ''),
      value: skill.id,
      icon: () => <Image source={{ uri: getFileUrl(skill.icon, 'skill') }} style={{ width: 30, height: 30 }} />,
    })), [skills, jobOfferSkills, t]);

  const handleOnSelectSkill = item =>
    setJobOfferSkills([...jobOfferSkills, skills.find(skill => skill.id === item.value)]);

  const handleEditSkill = skill => () => setJobOfferSkillEdition(skill);

  const handleCloseBottomModal = () => setJobOfferSkillEdition(null);

  const handleDeleteJobOfferSkill = () => {
    setJobOfferSkills(jobOfferSkills.filter(us => us.id !== jobOfferSkillEdition.id));
    setJobOfferSkillEdition(null);
  };

  const handleOpenEditJobOfferSkillLevelModal = () => {
    setJobOfferSkillLevelEdition(jobOfferSkillEdition);
    setJobOfferSkillEdition(null);
  };

  const handleCancelEditJobOfferSkillLevelModal = () => {
    setJobOfferSkillEdition(jobOfferSkillLevelEdition);
    setJobOfferSkillLevelEdition(null);
  };

  const handleEditJobOfferSkillLevel = skillLevel => () => {
    setJobOfferSkills(jobOfferSkills.map(us => {
      if (us.id === jobOfferSkillLevelEdition.id) {
        return { ...us, skillLevel };
      }
      return us;
    }));
    setJobOfferSkillLevelEdition(null);
  };

  const handleRemoveJobOfferSkillLevel = () => {
    setJobOfferSkills(jobOfferSkills.map(us => {
      if (us.id === jobOfferSkillLevelEdition.id) {
        delete us.skillLevel;
        return us;
      }
      return us;
    }));
    setJobOfferSkillLevelEdition(null);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await create('/recruiters/job-offers', {
      jobOffer: {
        description: jobOffer.description,
        title: jobOffer.title,
        educationsRequired: jobOffer.educationsRequired,
        experiencesRequired: jobOffer.experiencesRequired,
      },
      jobSalary: {
        min: jobOffer.jobSalary[0],
        max: jobOffer.jobSalary[1],
      },
      jobOfferQuestions: jobOffer.jobOfferQuestions,
      jobContracts: jobOffer.jobContracts,
      jobPositionTakings: jobOffer.jobPositionTakings,
      skills: jobOfferSkills.map((jos, i) => ({
        id: jos.id,
        sort: i,
        skillLevel: jos.skillLevel?.id,
      })),
    })
      .catch(console.error);
    setLoading(false);
    navigation.navigate('HomePage');
  };

  const handleAddQuestion = () => {
    setJobOffer({
      ...jobOffer,
      jobOfferQuestions: [
        ...jobOffer.jobOfferQuestions,
        { uuid: uuidv4(), text: '' },
      ],
    });
  };

  const handleRemoveQuestion = uuid => () => {
    setJobOffer({
      ...jobOffer,
      jobOfferQuestions: jobOffer.jobOfferQuestions.filter(joq => joq.uuid !== uuid),
    });
  };

  const renderItemDragSortable = (skill, index, isMoved) => (
    <CustomTouchableOpacity
      onPress={handleEditSkill(skill)}
      onLongPress={() => {
        setIsMovingJobOfferSkill(true);
        sortableViewRef.current.startTouch(skill, index);
      }}
      onPressOut={() => sortableViewRef.current.onPressOut()}
    >
      <View
        style={[styles.skillCardWrapper, { backgroundColor: isMoved ? COLORS.GREY_EXTRA_LIGHT : COLORS.TRANSPARENT }]}
      >
        <SkillCard
          img={getFileUrl(skill.icon, 'skill')}
          title={t(`common:skills.${skill.name}`).replace('skills.', '')}
          subtitle={skill.skillLevel && t(`common:skillLevels.${skill.skillLevel.name}`)}
        />
      </View>
    </CustomTouchableOpacity>
  );

  return (
    <Layout
      type="wave"
      small
      backButton
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      onPressAvatar={() => navigation.navigate('ProfilePage')}
      scrollable
      scrollEnabled={(Platform.OS !== 'android' || scrollEnabled) && !isMovingJobOfferSkill}
      loading={loading}
    >
      <Header subtitle={t('subtitle')} helper={t('helper')} />
      <View style={[styles.container, { height: '100%', marginBottom: 70 }]}>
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
          style={styles.inputText}
        />
        <CustomInput
          type="text"
          label={t('description')}
          placeholder={t('placeholders.description')}
          multiline
          value={jobOffer.description}
          onChange={handleOnChange('description')}
          required
          t={t}
          error={jobOfferError.some(joe => joe === 'description') && t('common:thisFieldIsRequired')}
          style={styles.inputText}
        />
        <CustomInput
          type="text"
          label={t('educationsRequired')}
          placeholder={t('placeholders.educationsRequired')}
          value={jobOffer.educationsRequired}
          onChange={handleOnChange('educationsRequired')}
          required
          t={t}
          style={styles.inputText}
        />
        <CustomInput
          type="text"
          label={t('experiencesRequired')}
          placeholder={t('placeholders.experiencesRequired')}
          value={jobOffer.experiencesRequired}
          onChange={handleOnChange('experiencesRequired')}
          required
          t={t}
          style={styles.inputText}
        />
        <View style={{ marginBottom: 20, zIndex: 1 }}>
          <View>
            <View style={styles.skills}>
              <AnySizeDragSortableView
                ref={sortableViewRef}
                dataSource={jobOfferSkills}
                keyExtractor={skill => skill.id}
                renderItem={renderItemDragSortable}
                onDataChange={(data, callback) => {
                  setJobOfferSkills(data);
                  callback();
                }}
                movedWrapStyle={styles.itemMoved}
                onDragEnd={() => setIsMovingJobOfferSkill(false)}
              />
            </View>
            {!jobOfferSkills.length && (
              <HelperText grey>{t('createCvSkillsPage:onSkillNeededAtLeast')}</HelperText>
            )}
            <CustomPicker
              placeholder={t('createCvSkillsPage:addSkill')}
              items={pickerItems}
              onSelectItem={handleOnSelectSkill}
              searchable
              onOpen={() => setScrollEnabled(false)}
              onClose={() => setScrollEnabled(true)}
              dropDownDirection={Platform.OS === 'android' ? 'BOTTOM' : 'AUTO'}
              style={{ marginTop: 10 }}
            />
          </View>
          <CustomBottomModal
            t={t}
            title={t('createCvSkillsPage:whatDoYouWant', {
              skill: t(`common:skills.${jobOfferSkillEdition?.name}`).replace('skills.', ''),
            })}
            buttons={[
              {
                key: 'editLevel',
                text: t('editLevel'),
                squared: true,
                onPress: handleOpenEditJobOfferSkillLevelModal,
              },
              {
                key: 'delete',
                text: t('common:delete'),
                squared: true,
                onPress: handleDeleteJobOfferSkill,
              },
            ]}
            onCancelPress={handleCloseBottomModal}
            isVisible={!!jobOfferSkillEdition}
          />
          <CustomModal
            t={t}
            title={t('whatIsTheRequiredLevelOfSkill', {
              skill: t(`common:skills.${jobOfferSkillLevelEdition?.name}`).replace('skills.', ''),
            })}
            buttons={jobOfferSkillLevelEdition?.skillLevels?.length
              ? [
                ...(jobOfferSkillLevelEdition?.skillLevels?.map(skillLevel => ({
                  key: skillLevel.name,
                  text: t(`common:skillLevels.${skillLevel.name}`),
                  squared: true,
                  onPress: handleEditJobOfferSkillLevel(skillLevel),
                })) ?? []),
                ...(jobOfferSkills.some(us => us.id === jobOfferSkillLevelEdition.id && us.skillLevel)
                  ? [{
                    key: 'removeSkillLevel',
                    text: t('common:skillLevels.removeSkillLevel'),
                    squared: true,
                    onPress: handleRemoveJobOfferSkillLevel,
                  }]
                  : []
                ),
              ]
              : [{
                key: 'noSkillLevelAvailable',
                text: t('common:skillLevels.noSkillLevelAvailable'),
                squared: true,
                disabled: true,
              }]
            }
            isVisible={!!jobOfferSkillLevelEdition}
            onCancelPress={handleCancelEditJobOfferSkillLevelModal}
          />
        </View>
        <TitleText>
          {t('jobContracts')}
          <Text style={{ color: COLORS.RED }}> *</Text>
        </TitleText>
        {jobContracts.map(jobContract => (
          <CustomCheckbox
            key={jobContract.id}
            title={t(`common:contracts.${jobContract.name}`)}
            checked={jobOffer.jobContracts.some(jc => jc.id === jobContract.id)}
            onPress={handleChangeCheckbox('jobContracts', jobContract)}
          />
        ))}
        <TitleText style={styles.checkBoxListTitle}>
          {t('jobPositionTakings')}
          <Text style={{ color: COLORS.RED }}> *</Text>
        </TitleText>
        {jobPositionTakings.map(jobPositionTaking => (
          <CustomCheckbox
            key={jobPositionTaking.id}
            title={t(`common:jobPositionTakings.${jobPositionTaking.name}`)}
            checked={jobOffer.jobPositionTakings.some(jpt => jpt.id === jobPositionTaking.id)}
            onPress={handleChangeCheckbox('jobPositionTakings', jobPositionTaking)}
          />
        ))}
        <TitleText style={styles.checkBoxListTitle}>
          {t('salary')}
          <Text style={{ color: COLORS.RED }}> *</Text>
        </TitleText>
        <CustomMultiSlider
          onChange={handleChangeSalary}
          values={jobOffer.jobSalary}
          minValue={4000}
          maxValue={100000}
          displayValues
          displayValuesFormat="abbreviateNumber"
          displaySuffixValues={t('common:moneySymbol')}
        />
        <TitleText style={styles.checkBoxListTitle}>
          {t('preInterviewQuestions')}
          <Text style={{ color: COLORS.RED }}> *</Text>
        </TitleText>
        {jobOffer.jobOfferQuestions.map((jobOfferQuestion, index) => (
          <CustomInput
            key={jobOfferQuestion.uuid}
            type="text"
            label={t('common:questionNumber', { number: index + 1 })}
            value={jobOfferQuestion.text}
            onChange={handleOnChange('jobOfferQuestions', index)}
            required
            t={t}
            actionIconName="trash-can"
            handleOnPressActionIcon={handleRemoveQuestion(jobOfferQuestion.uuid)}
            style={styles.inputText}
          />
        ))}
        <CustomButton invertColor onPress={handleAddQuestion}>
          <MaterialCommunityIcons
            name="plus"
            color={COLORS.BLUE}
            size={20}
          />
          {t('addQuestion')}
        </CustomButton>
        <CustomButton onPress={handleSubmit} style={styles.validateButton}>
          {t('validate')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default NewOffer;