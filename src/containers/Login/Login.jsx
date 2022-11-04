import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import TextButton from 'components/Button/TextButton';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: 70,
  },
});

const Login = ({ navigation }) => {
  const { t } = useTranslation('loginPage');
  const container = useContainerDimensions();
  const { login } = useStrapi();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleConnect = async () => {
    try {
      await login({ identifier: email, password });
    } catch (e) {
      if (e.error?.name === 'ApplicationError' && e.error?.message === 'Your account email is not confirmed') {
        navigation.navigate('ConfirmEmailPage', { email });
      } else {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    }
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
      small
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View style={styles.inputBox}>
          <CustomInput
            placeholder={t('common:placeholder.email')}
            containerStyle={{ marginBottom: 30 }}
            label={t('common:email')}
            onChange={handleChange(setEmail)}
            autoCapitalize="none"
            autoCompleteType="email"
            textContentType="emailAddress"
            keyboardType="email-address"
          />
          <CustomInput
            placeholder={t('common:placeholder.password')}
            type="password"
            label={t('common:password')}
            onChange={handleChange(setPassword)}
            autoCapitalize="none"
            autoCompleteType="password"
            textContentType="password"
            keyboardType="default"
          />
          <TextButton onPress={() => navigation.navigate('ForgotPasswordPage')} style={{ alignSelf: 'flex-end' }}>
            {t('forgotPassword')}
          </TextButton>
        </View>
        <View>
          <CustomButton onPress={handleConnect}>
            {t('common:connect')}
          </CustomButton>
          <TextButton
            onPress={() => navigation.navigate('RegisterPage')}
            style={{ alignSelf: 'center', marginTop: 15 }}
          >
            {t('noAccount')}
          </TextButton>
        </View>
      </View>
    </Layout>
  );
};

export default Login;