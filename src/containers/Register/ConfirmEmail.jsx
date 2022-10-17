import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';
import TextButton from 'components/Button/TextButton';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  title: {
    marginBottom: 15,
  },
  helper: {
    marginBottom: 20,
  },
});

const ConfirmEmail = ({ navigation, route: { params: { email } } }) => {
  const { t } = useTranslation('confirmEmailPage');
  const container = useContainerDimensions();
  const { sendEmailConfirmation } = useStrapi();

  // TODO actually, it is not possible to resend mail if the user leave this page after register.
  const handleEmailNotReceived = () => sendEmailConfirmation({ email });

  const handleConfirm = () => navigation.navigate('LoginPage');

  const handleBack = () => navigation.navigate('WelcomePage');

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton={handleBack}
      small
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <TitleText style={styles.title}>
            {t('confirmYourEmail')}
          </TitleText>
          <HelperText style={styles.helper}>
            {t('explanations', { email })}
          </HelperText>
          <TextButton onPress={handleEmailNotReceived} style={{ marginBottom: 120 }}>
            {t('noReceivedEmail')}
          </TextButton>
          <CustomButton onPress={handleConfirm}>
            {t('continue')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default ConfirmEmail;