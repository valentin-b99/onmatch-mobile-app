import React, { useState } from 'react';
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
import ErrorModal from '../../components/Modal/ErrorModal';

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

// TODO: add api for login
const ForgotPassword = ({ navigation }) => {
  const { t } = useTranslation('forgotPasswordPage');
  const container = useContainerDimensions();
  const { forgotPassword } = useStrapi();
  const [error, setError] = useState([{}, false]);

  const [email, setEmail] = useState('');

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleSubmit = async () => {
    try {
      await forgotPassword({ email });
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
            placeholder={t('common:placeholder.email')}
            style={{ marginBottom: 70 }}
            label={t('common:email')}
            onChange={handleChange(setEmail)}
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

export default ForgotPassword;