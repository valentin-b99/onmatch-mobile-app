import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';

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

// TODO: add api for login
const Login = ({ navigation }) => {
  const { t } = useTranslation('loginPage');
  const container = useContainerDimensions();

  const handleConnect = () => {
    // TODO connect

    navigation.navigate('HomePage');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <View style={styles.inputBox}>
            <CustomInput
              placeholder={t('common:placeholder.email')}
              style={{ marginBottom: 30 }}
              label={t('common:email')}
            />
            <CustomInput
              placeholder={t('common:placeholder.password')}
              type="password"
              label={t('common:password')}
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
      </View>
    </Layout>
  );
};

export default Login;