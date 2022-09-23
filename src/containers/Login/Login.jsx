import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import TextButton from 'components/Button/TextButton';
import ErrorModal from '../../components/Modal/ErrorModal';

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
  const [error, setError] = useState([{}, false]);

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleConnect = async () => {
    try {
      await login({ identifier: email, password });
    } catch(e) {
      setError(e);
    }
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
    >
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.inputBox}>
            <CustomInput
              placeholder={t('common:placeholder.email')}
              style={{ marginBottom: 30 }}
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
        </KeyboardAvoidingView>
      </View>
    </Layout>
  );
};

export default Login;