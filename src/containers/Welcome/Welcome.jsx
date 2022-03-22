import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import FullLogo from 'components/Logo/FullLogo';
import CustomButton from 'components/Button/CustomButton';


const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'center',
    height: '100%',
  },
  wrapper: {
    height: '100%',
    justifyContent: 'space-around',
  },
  topBox: {
    marginTop: 50,
    alignItems: 'center',
  },
  welcome: {
    marginTop: 25,
    color: COLORS.WHITE,
    fontSize: 36,
    fontWeight: 'bold',
  },
  bottomBox: {
    marginBottom: WINDOW.height * 0.1,
    width: WINDOW.width * 0.8,
  },
});

const Welcome = ({ navigation }) => {
  const { t } = useTranslation('welcomePage');

  //TODO: savoir si qqun et deja connecté

  return (
    <Layout
      type="full"
      hideNavbar
      navigation={navigation}
      containerStyle={styles.container}
    >
      <View style={styles.wrapper}>
        <View style={styles.topBox}>
          <FullLogo/>
          <Text style={styles.welcome}>{t('title')}</Text>
        </View>
        <View style={styles.bottomBox}>
          <CustomButton
            invertColor
            style={{ marginBottom: 25 }}
            onPress={() => navigation.navigate('LoginPage')}
          >
            {t('connect')}
          </CustomButton>
          <CustomButton
            invertColor
            onPress={() => navigation.navigate('RegisterPage')}
          >
            {t('register')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default Welcome;
