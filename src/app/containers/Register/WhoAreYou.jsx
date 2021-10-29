import React, {} from 'react';
import { StyleSheet, Text, View } from 'react-native';

import CustomButton from '../../components/Buttons/CustomButton';
import OvalTopBar from '../../components/OvalTopBar';

import GLOBALS from '../../../../constants';
import i18n from 'i18n-js';

export default function Register({ navigation }) {
  const onNavigationPress = async () => {
    navigation.navigate('Register');
  };

  const JobSeekerPress = async () => {
    navigation.navigate('PersonalInformations');
  };

  const RecruiterPress = async () => {
    navigation.navigate('FewInformations');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text="S'enregistrer" onPress={onNavigationPress}/>

      <View style={styles.textView}>
        <Text style={{ fontSize: 18, color: '#444444', fontWeight: 'bold' }}>Vous êtes ?</Text>
      </View>

      <View style={styles.buttonView}>
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
            text={i18n.t('jobSeeker')}
            marginBottom="8%"
            onPress={JobSeekerPress}
        />
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
            text={i18n.t('recruiter')}
            marginBottom="0%"
            onPress={RecruiterPress}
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
    marginTop: '25%',
  },
});
