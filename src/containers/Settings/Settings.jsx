import React, { useState } from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';

import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';
import { useTranslation } from 'react-i18next';
import ErrorModal from '../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  options: {
    marginBottom: 50,
  },
  title: {
    marginLeft: 10,
    marginBottom: 5,
    color: COLORS.DARK_GREY,
  },
  btnOptions: {
    height: 50,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  textOptions: {
    marginLeft: 10,
  },
  btnLogout: {
    height: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const Settings = () => {
  const { t } = useTranslation('settingsPage');
  const { logout } = useStrapi();
  const [error, setError] = useState([{}, false]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch(e) {
      setError(e);
    }
  };

  //@todo translate all messages
  return (
    <View style={styles.container} >
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View style={styles.options}>
        <Text style={styles.title}>
          {t('contactUs')}
        </Text>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            {t('phoneNumber')}
          </Text>
        </View>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            {t('connectedAccount')}
          </Text>
        </View>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            {t('email')}
          </Text>
        </View>
      </View>

      <View style={styles.options}>
        <Text style={styles.title}>
          {t('contactUs')}
        </Text>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            {t('helpAndSupport')}
          </Text>
        </View>
      </View>

      <TouchableOpacity onPress={handleLogout} style={styles.btnLogout}>
        <Text>{t('disconnect')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Settings;