import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import EducationCard from 'components/Card/ExperienceCard';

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

const CreateCvEducations = ({ navigation }) => {
  const { t } = useTranslation('educationsListPage');
  const { getUser } = useStrapi();
  const currentUser = getUser();
  const container = useContainerDimensions();

  const handleAddEducation = () => navigation.navigate('JobSeeker/CreateCV/CreateEducationPage');

  const handleDeleteEducation = educations => () => {
    // TODO
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton
      scrollable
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
          <CustomButton invertColor style={styles.button}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvEducations;