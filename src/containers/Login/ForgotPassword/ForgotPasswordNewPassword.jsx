import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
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

const ForgotPasswordNewPassword = ({ navigation, route: { params: { code } } }) => {
  const { t } = useTranslation('forgotPasswordNewPasswordPage');
  const container = useContainerDimensions();
  const { resetPassword } = useStrapi();

  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await resetPassword({ code, password, passwordConfirmation });
      navigation.navigate('HomePage');
    } catch(e) {
      console.error(e); // TODO sentry
      Alert.alert(t('error.submit.title'), t('error.submit.message')); // TODO translate
    }
    setLoading(false);
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
      small
      loading={loading}
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <TitleText style={{ marginBottom: 4 }}>
            {t('forgotPassword')}
          </TitleText>
          <TitleText style={styles.title}>
            {t('newPassword')}
          </TitleText>
          <HelperText style={styles.helper}>
            {t('explanations')}
          </HelperText>
          <CustomInput
            placeholder={t('common:placeholder.password')}
            style={{ marginBottom: 15 }}
            label={t('common:password')}
            onChange={handleChange(setPassword)}
            autoCapitalize="none"
            autoCompleteType="password"
            textContentType="password"
            keyboardType="default"
          />
          <CustomInput
            placeholder={t('placeholder.passwordConfirmation')}
            style={{ marginBottom: 70 }}
            label={t('passwordConfirmation')}
            onChange={handleChange(setPasswordConfirmation)}
            autoCapitalize="none"
            autoCompleteType="password"
            textContentType="password"
            keyboardType="default"
          />
          <View>
            <CustomButton onPress={handleSubmit}>
              {t('submit')}
            </CustomButton>
            <TextButton onPress={() => navigation.navigate('LoginPage')} style={{ alignSelf: 'center', marginTop: 15 }}>
              {t('backToLogin')}
            </TextButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default ForgotPasswordNewPassword;