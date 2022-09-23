import React, { useState } from 'react';
import { Text, View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomSwitch from 'components/Checkbox/CustomSwitch';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import TextButton from 'components/Button/TextButton';
import ErrorModal from '../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: 50,
    marginTop: 70,
  },
  textBox: {
    marginBottom: 20,
  },
  cguBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    maxWidth: '100%',
    flexWrap: 'wrap',
  },
  cguTextStyle: {
    color: COLORS.DARK_GREY,
    fontSize: 13,
  },
  cguStyle: {
    color: COLORS.BLUE,
    textDecorationLine: 'underline',
    fontSize: 13,
  },
  switch: {
    marginTop: 20,
  },
});

const Register = ({ navigation }) => {
  const { t } = useTranslation('registerPage');
  const container = useContainerDimensions();
  const { register } = useStrapi();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRecruiter, setIsRecruiter] = useState(false);
  const [error, setError] = useState([{}, false]);

  const handleChange = method => ({ nativeEvent: { text } }) => method(text);

  const handleRegister = async () => {
    try {
      await register({ email, password, type: isRecruiter ? 'recruiter' : 'job_seeker' });
      if (isRecruiter)
        navigation.navigate('JobSeeker/AccountInformations/MandatoryInfoPage');
      else
        navigation.navigate('Recruiter/CreateCompany');
    } catch(e) {
      setError(e); // TODO sentry
      alert('An error occured!'); // TODO translate
    }
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      scrollable
      backButton
    >
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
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
              required
              t={t}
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
              required
              t={t}
              autoCapitalize="none"
              autoCompleteType="password"
              textContentType="password"
              keyboardType="default"
            />
            <CustomSwitch
              title={t('iAmRecruiter')}
              checked={isRecruiter}
              onPress={() => setIsRecruiter(!isRecruiter)}
              style={styles.switch}
              textStyle={{ color: COLORS.DARK_GREY }}
            />
          </View>
          <View style={styles.textBox}>
            <View style={styles.cguBox}>
              <Text style={styles.cguTextStyle}>
                {t('cgu.1')}
              </Text>
              <CustomTouchableOpacity onPress={() => navigation.navigate('TermsOfUsePage')}>
                <Text style={styles.cguStyle}>{t('cgu.2')}</Text>
              </CustomTouchableOpacity>
              <Text style={styles.cguTextStyle}>
                {t('cgu.3')}
              </Text>
            </View>
            <CustomButton onPress={handleRegister}>
              {/* TODO
                <CustomButton onPress={() => navigation.navigate('JobSeeker/AccountInformations/MandatoryInfoPage')}>
              */}
              {t('common:register')}
            </CustomButton>
            <TextButton onPress={() => navigation.navigate('LoginPage')} style={{ alignSelf: 'center', marginTop: 15 }}>
              {t('haveAccount')}
            </TextButton>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Layout>
  );
};

export default Register;