import React, { useState } from 'react';
import { View, StyleSheet, Alert, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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

const ForgotPassword = ({ navigation }) => {
  const { t } = useTranslation('forgotPasswordPage');
  const container = useContainerDimensions();
  const { forgotPassword } = useStrapi();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await forgotPassword({ email });
      navigation.navigate('ForgotPasswordCodePage');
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
          <KeyboardAwareScrollView behavior={Platform.OS === 'ios' ? 'padding' : null}>
            <TitleText style={{ marginBottom: 4 }}>
              {t('forgotPassword')}
            </TitleText>
            <TitleText style={styles.title}>
              {t('enterCode')}
            </TitleText>
            <HelperText style={styles.helper}>
              {t('explanations')}
            </HelperText>
            <CustomInput
              placeholder={t('common:placeholder.email')}
              style={{ marginBottom: 70 }}
              label={t('common:email')}
              onChange={handleChange(setEmail)}
              autoCapitalize="none"
              autoCompleteType="email"
              textContentType="emailAddress"
              keyboardType="email-address"
            />
            <View>
              <CustomButton onPress={handleSubmit}>
                {t('common:next')}
              </CustomButton>
              <TextButton
                onPress={() => navigation.navigate('LoginPage')}
                style={{ alignSelf: 'center', marginTop: 15 }}
              >
                {t('backToLogin')}
              </TextButton>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </View>
    </Layout>
  );
};

export default ForgotPassword;