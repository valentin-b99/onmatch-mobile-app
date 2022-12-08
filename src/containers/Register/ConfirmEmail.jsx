import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';
import TextButton from 'components/Button/TextButton';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';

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
  const { sendEmailConfirmation, confirmEmail } = useStrapi();

  const [confirmationToken, setConfirmationToken] = useState('');

  const handleOnChange = e => setConfirmationToken(e.nativeEvent.text);

  const handleEmailNotReceived = () => sendEmailConfirmation({ email });

  const handleConfirm = () => {
    confirmEmail({ email, confirmationToken })
      .then(() => navigation.navigate('HomePage'))
      .catch(e => {
        console.error(e); // TODO sentry
        Alert.alert(t('error.handleConfirm.title'), t('error.handleConfirm.message'));
      });
  };

  const handleBack = () => navigation.navigate('WelcomePage');

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton={handleBack}
      small
      scrollable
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
          <RequiredFields t={t} />
          <CustomInput
            type="numeric"
            label={t('confirmationToken')}
            placeholder={t('confirmationTokenPlaceholder')}
            value={confirmationToken}
            onChange={handleOnChange}
            required
            t={t}
          />
          <CustomButton onPress={handleConfirm} style={{ marginTop: 20 }} disabled={confirmationToken.length !== 6}>
            {t('continue')}
          </CustomButton>
          <TextButton onPress={handleEmailNotReceived} style={{ marginTop: 20, marginBottom: 80, textAlign: 'center' }}>
            {t('noReceivedEmail')}
          </TextButton>
        </View>
      </View>
    </Layout>
  );
};

export default ConfirmEmail;