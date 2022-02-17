import React, {} from 'react';
import { StyleSheet, Text, View } from 'react-native';


import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';
import i18n from 'i18n-js';

export default function Register({ navigation }) {
  const onNavigationPress = async () => {
    navigation.navigate('PersonalInformations');
  };

  const createCVPress = async () => {
    navigation.navigate('GlobalInformations');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text={i18n.t('register')} onPress={onNavigationPress}/>

      <View style={styles.textView}>
        <Text style={{ fontSize: 18, color: '#444444', fontWeight: 'bold' }}>Avez-vous un CV ?</Text>
      </View>

      <View style={styles.buttonView}>
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
            text={i18n.t('downloadCV')}
            marginBottom="8%"
        />
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
            text={i18n.t('createCV')}
            marginBottom="8%"
            onPress={createCVPress}
        />
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
            text={i18n.t('linkedIn')}
            marginBottom="0%"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  textView: {
    marginTop: '35%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '15%',
  },
});
