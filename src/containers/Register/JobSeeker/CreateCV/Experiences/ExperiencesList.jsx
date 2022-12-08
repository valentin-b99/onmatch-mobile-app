import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import ExperienceCard from 'components/Card/ExperienceCard';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  noExperience: {
    marginTop: '35%',
  },
  buttons: {
    marginTop: 20,
  },
  button: {
    marginBottom: 20,
  },
});

const ExperiencesList = ({ navigation }) => {
  const { t } = useTranslation('experiencesListPage');
  const { getUser, delete: del, updateUser, update, find } = useStrapi();
  const currentUser = getUser();
  const container = useContainerDimensions();

  const [loading, setLoading] = useState(false);

  const handleAddExperience = () => navigation.navigate('JobSeeker/CreateCV/CreateExperiencePage');

  const handleDeleteExperience = experience => async () => {
    setLoading(true);
    await del('/job-seekers/experiences', experience.id);
    const experiences = await find('/job-seekers/experiences');
    await updateUser({ experiences });
    setLoading(false);
  };

  const handleNext = async () => {
    setLoading(true);
    const userInfo = await update('/users/informations/me', { createCvExperienceCompleted: true });
    await updateUser({ userInformation: userInfo });
    setLoading(false);
    navigation.navigate('JobSeeker/CreateCV/CreateCvSkillsPage');
  };

  return (
    <Layout
      type="wave"
      small
      hideNavbar
      backButton={() => navigation.navigate('JobSeeker/CreateCV/EducationsListPage')}
      loading={loading}
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View
          onLayout={container.handleOnLayout}
        >
          <View>
            <ScrollView style={{ height: '60%' }}>
              {currentUser.experiences?.length === 0 ? (
                <View style={styles.noExperience}>
                  <Text style={{ textAlign: 'center', fontSize: 15 }}>{t('noExperience')}</Text>
                </View>
              ):(
                <View>
                  {currentUser.experiences?.map(experience => (
                    <ExperienceCard
                      t={t}
                      key={experience?.id}
                      {...experience}
                      longPressBottomModalProps={{
                        title: t('whatDoYouWant'),
                        buttons: [
                          {
                            text: t('common:delete'),
                            squared: true,
                            onPress: handleDeleteExperience(experience),
                          },
                        ],
                      }}
                    />
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
          <View style={styles.buttons}>
            <CustomButton onPress={handleAddExperience} style={styles.button}>
              {t('addExperience')}
            </CustomButton>
            <CustomButton onPress={handleNext} invertColor style={styles.button}>
              {t('common:next')}
            </CustomButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default ExperiencesList;