import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import EducationCard from 'components/Card/EducationCard';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  button: {
    marginTop: 20,
  },
});

const EducationsList = ({ navigation }) => {
  const { t } = useTranslation('educationsListPage');
  const { getUser, delete: del, updateUser, update, find } = useStrapi();
  const currentUser = getUser();
  const container = useContainerDimensions();

  const [loading, setLoading] = useState(false);

  const handleAddEducation = () => navigation.navigate('JobSeeker/CreateCV/CreateEducationPage');

  const handleDeleteEducation = education => async () => {
    setLoading(true);
    await del('/job-seekers/educations', education.id);
    const educations = await find('/job-seekers/educations');
    await updateUser({ educations });
    setLoading(false);
  };

  const handleNext = async () => {
    setLoading(true);
    await update('/users/informations/me', { createCvEducationCompleted: true });
    setLoading(false);
    navigation.navigate('JobSeeker/CreateCV/ExperiencesListPage');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton={() => navigation.navigate('UserInformationPage')}
      scrollable
      loading={loading}
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View
          onLayout={container.handleOnLayout}
          style={[styles.container, {
            height: container.height === 'auto' ? 'auto' : container.height - container.insets - (WINDOW.height * 0.11),
          }]}
        >
          <View>
            {currentUser.educations?.map(education => (
              <EducationCard
                t={t}
                key={education?.id}
                {...education}
                longPressBottomModalProps={{
                  title: t('whatDoYouWant'),
                  buttons: [
                    {
                      text: t('common:delete'),
                      squared: true,
                      onPress: handleDeleteEducation(education),
                    },
                  ],
                }}
              />
            ))}
            <CustomButton onPress={handleAddEducation} style={styles.button}>
              {t('addEducation')}
            </CustomButton>
          </View>
          <CustomButton onPress={handleNext} invertColor style={styles.button}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default EducationsList;