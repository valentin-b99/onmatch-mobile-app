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
    navigation.navigate('PersonalInformations');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text={i18n.t('register')} onPress={onNavigationPress}/>

      <View style={styles.messageViews}>
        <Text style={{ color: '#000000', fontWeight: 'bold', fontSize:15 }}>Créer un CV pour postuler</Text>
        <Text style={{ color: '#000000' }}>
          Pour postuler aux offres d'emplois que vous propose OnMatch, vous devez d'abord créer un CV ou un téléverser un
        </Text>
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
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '7%',
    marginBottom: '20%',
  },
   messageViews: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginTop: '60%',
  },
});
