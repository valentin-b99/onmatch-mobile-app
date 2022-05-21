import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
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

const ConfirmEmail = ({ navigation }) => {
  const { t } = useTranslation('confirmEmailPage');
  const container = useContainerDimensions();
  const { getUser, sendEmailConfirmation } = useStrapi();
  const currentUser = getUser();

  const handleConfirm = () => {
    // TODO confirm

    navigation.navigate('JobSeeker/AccountInformations/MandatoryInfoPage');
  };

  const handleEmailNotReceived = () => sendEmailConfirmation({ email: currentUser.email });

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <TitleText style={styles.title}>
            {t('confirmYourEmail')}
          </TitleText>
          <HelperText style={styles.helper}>
            {t('explanations', { email: currentUser.email })}
          </HelperText>
          <CustomInput
            placeholder={t('common:placeholder.password')}
            type="password"
            label={t('verificationCode')}
            autoCapitalize="none"
            autoCompleteType="password"
            textContentType="password"
            keyboardType="default"
          />
          <TextButton onPress={handleEmailNotReceived} style={{ marginBottom: 70 }}>
            {t('noReceivedCode')}
          </TextButton>
          <CustomButton onPress={handleConfirm}>
            {t('common:continue')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default ConfirmEmail;