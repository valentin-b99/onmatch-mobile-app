import React, { useState, useEffect, useMemo, useRef } from 'react';
import { View, StyleSheet, Image, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AnySizeDragSortableView } from 'react-native-drag-sort';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import CustomPicker from 'components/Picker/CustomPicker';
import SkillCard from 'components/Card/SkillCard';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomBottomModal from 'components/Modal/CustomBottomModal';
import CustomModal from 'components/Modal/CustomModal';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  skillsWrapper: {
    marginTop: '24%',
    marginBottom: 30,
    height: WINDOW.height * 0.4,
  },
  skillsWrapperOpened: {
    marginBottom: 0,
    height: WINDOW.height * 0.197,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    height: '100%',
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
});

const CreateCvSkills = ({ navigation }) => {
  const { t } = useTranslation('createCvSkillsPage');
  const { find, getFileUrl, update, updateUser, getUser } = useStrapi();
  const container = useContainerDimensions();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [skills, setSkills] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [userSkillEdition, setUserSkillEdition] = useState(null);
  const [userSkillLevelEdition, setUserSkillLevelEdition] = useState(null);
  const [skillsDropdownOpen, setSkillsDropdownOpen] = useState(false);

  const sortableViewRef = useRef();

  useEffect(async () => {
    setLoading(true);
    const _skills = await find('/skills');
    setSkills(_skills);
    setUserSkills(currentUser.userSkills.map(us => us.skill));
    setLoading(false);
  }, []);

  const pickerItems = useMemo(() => skills
    .filter(skill => !userSkills.some(us => us.id === skill.id))
    .map(skill => ({
      label: t(`common:skills.${skill.name}`).replace('skills.', ''),
      value: skill.id,
      icon: () => <Image source={{ uri: getFileUrl(skill.icon, 'skill') }} style={{ width: 30, height: 30 }} />,
    })), [skills, userSkills, t]);

  const handleOnSelectSkill = item => setUserSkills([...userSkills, skills.find(skill => skill.id === item.value)]);

  const handleEditSkill = skill => () => setUserSkillEdition(skill);

  const handleCloseBottomModal = () => setUserSkillEdition(null);

  const handleOpenEditUserSkillLevelModal = () => {
    setUserSkillLevelEdition(userSkillEdition);
    setUserSkillEdition(null);
  };

  const handleCancelEditUserSkillLevelModal = () => {
    setUserSkillEdition(userSkillLevelEdition);
    setUserSkillLevelEdition(null);
  };

  const handleEditUserSkillLevel = skillLevel => () => {
    setUserSkills(userSkills.map(us => {
      if (us.id === userSkillLevelEdition.id) {
        return { ...us, skillLevel };
      }
      return us;
    }));
    setUserSkillLevelEdition(null);
  };

  const handleRemoveUserSkillLevel = () => {
    setUserSkills(userSkills.map(us => {
      if (us.id === userSkillLevelEdition.id) {
        delete us.skillLevel;
        return us;
      }
      return us;
    }));
    setUserSkillLevelEdition(null);
  };

  const handleDeleteUserSkill = () => {
    setUserSkills(userSkills.filter(us => us.id !== userSkillEdition.id));
    handleCloseBottomModal();
  };

  const handleSubmit = async () => {
    setLoading(true);
    const newUserSkills = await update('/job-seekers/skills', {
      skills: userSkills.map((us, i) => ({
        id: us.id,
        sort: i,
        skillLevel: us.skillLevel?.id,
      })),
    });
    await updateUser({ userSkills: newUserSkills });
    setLoading(false);
    navigation.navigate('JobSeeker/JobResearchInformationPage');
  };

  const renderItemDragSortable = (skill, index, isMoved) => (
    <CustomTouchableOpacity
      onPress={handleEditSkill(skill)}
      onLongPress={() => sortableViewRef.current.startTouch(skill, index)}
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
      hideNavbar
      backButton={() => navigation.navigate('JobSeeker/CreateCV/ExperiencesListPage')}
      loading={loading}
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View onLayout={container.handleOnLayout}>
          <View
            style={[
              styles.skillsWrapper,
              Platform.OS === 'android' && skillsDropdownOpen && styles.skillsWrapperOpened,
            ]}
          >
            {!userSkills.length && (
              <HelperText grey style={{ marginTop: 20 }}>{t('onSkillNeededAtLeast')}</HelperText>
            )}
            <View style={styles.skills}>
              <AnySizeDragSortableView
                ref={sortableViewRef}
                dataSource={userSkills}
                keyExtractor={skill => skill.id}
                renderItem={renderItemDragSortable}
                onDataChange={(data, callback) => {
                  setUserSkills(data);
                  callback();
                }}
                movedWrapStyle={styles.itemMoved}
              />
            </View>
          </View>
          <CustomBottomModal
            t={t}
            title={t('whatDoYouWant', { skill: t(`common:skills.${userSkillEdition?.name}`).replace('skills.', '') })}
            buttons={[
              {
                key: 'editLevel',
                text: t('editLevel'),
                squared: true,
                onPress: handleOpenEditUserSkillLevelModal,
              },
              {
                key: 'delete',
                text: t('common:delete'),
                squared: true,
                onPress: handleDeleteUserSkill,
              },
            ]}
            onCancelPress={handleCloseBottomModal}
            isVisible={!!userSkillEdition}
          />
          <CustomModal
            t={t}
            title={t('whatIsYourLevelOfSkill', {
              skill: t(`common:skills.${userSkillLevelEdition?.name}`).replace('skills.', ''),
            })}
            buttons={userSkillLevelEdition?.skillLevels?.length
              ? [
                ...(userSkillLevelEdition?.skillLevels?.map(skillLevel => ({
                  key: skillLevel.name,
                  text: t(`common:skillLevels.${skillLevel.name}`),
                  squared: true,
                  onPress: handleEditUserSkillLevel(skillLevel),
                })) ?? []),
                ...(userSkills.some(us => us.id === userSkillLevelEdition.id && us.skillLevel)
                  ? [{
                    key: 'removeSkillLevel',
                    text: t('common:skillLevels.removeSkillLevel'),
                    squared: true,
                    onPress: handleRemoveUserSkillLevel,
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
            isVisible={!!userSkillLevelEdition}
            onCancelPress={handleCancelEditUserSkillLevelModal}
          />
          <View>
            <CustomPicker
              placeholder={t('addSkill')}
              items={pickerItems}
              onSelectItem={handleOnSelectSkill}
              searchable
              dropDownDirection="TOP"
              onOpenChange={setSkillsDropdownOpen}
            />
          </View>
          <CustomButton onPress={handleSubmit} invertColor disabled={!userSkills.length} style={{ marginTop: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvSkills;