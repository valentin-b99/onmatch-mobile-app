import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import CustomPicker from 'components/Picker/CustomPicker';
import SkillCard from 'components/Card/SkillCard';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomBottomModal from 'components/Modal/CustomBottomModal';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginBottom: 20,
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

  useEffect(async () => {
    setLoading(true);
    const _skills = await find('/skills');
    setSkills(_skills);
    setUserSkills(currentUser.userSkills.map(us => us.skill));
    setLoading(false);
  }, []);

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
    setLoading(true);
    const newUserSkills = await update('/job-seekers/skills', {
      skills: userSkills.map(us => ({ id: us.id })),
    });
    await updateUser({ userSkills: newUserSkills });
    setLoading(false);
    navigation.navigate('JobSeeker/JobResearchInformationPage');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton={() => navigation.navigate('JobSeeker/CreateCV/ExperiencesListPage')}
      scrollable
      loading={loading}
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View
          onLayout={container.handleOnLayout}
          style={[styles.container, {
            height: container.height === 'auto'
              ? 'auto'
              : container.height - container.insets - (WINDOW.height * 0.11),
          }]}
        >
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
              <HelperText grey style={{ marginBottom: 20 }}>{t('onSkillNeededAtLeast')}</HelperText>
            )}
            <CustomPicker
              placeholder={t('addSkill')}
              items={pickerItems}
              onSelectItem={handleOnSelectSkill}
              searchable
            />
          </View>
          <CustomBottomModal
            t={t}
            title={t('whatDoYouWant', { skill: t(`common:skills.${userSkillEdition?.name}`).replace('skills.', '') })}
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
          <CustomButton onPress={handleSubmit} invertColor disabled={!userSkills.length} style={{ marginTop: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvSkills;