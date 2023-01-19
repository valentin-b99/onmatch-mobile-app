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

const ForgotPasswordCode = ({ navigation }) => {
  const { t } = useTranslation('forgotPasswordCodePage');
  const container = useContainerDimensions();

  const [code, setCode] = useState('');

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleSubmit = async () => navigation.navigate('ForgotPasswordNewPasswordPage', { code });

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
      small
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <TitleText style={{ marginBottom: 4 }}>
            {t('forgotPassword')}
          </TitleText>
          <TitleText style={styles.title}>
            {t('resetPassword')}
          </TitleText>
          <HelperText style={styles.helper}>
            {t('explanations')}
          </HelperText>
          <CustomInput
            type="numeric"
            placeholder={t('placeholder.code')}
            style={{ marginBottom: 70 }}
            label={t('code')}
            onChange={handleChange(setCode)}
            required
            t={t}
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

export default ForgotPasswordCode;