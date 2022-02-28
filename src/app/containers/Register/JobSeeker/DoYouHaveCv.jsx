import React, {} from 'react';
import { StyleSheet, Text, View } from 'react-native';


import i18n from 'i18n-js';
import COLORS from 'constants/colors';
import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';


const Register = ({ navigation }) => {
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
        <Text style={{ color: COLORS.BLACK, fontWeight: 'bold', fontSize:15 }}>Créer un CV pour postuler</Text>
        <Text style={{ color: COLORS.BLACK }}>
          Pour postuler aux offres d&apos;emplois que vous propose OnMatch,
          vous devez d&apos;abord créer un CV ou un téléverser un
        </Text>
      </View>

      <View style={styles.buttonView}>
        <CustomButton
          text={i18n.t('downloadCV')}
          marginBottom="8%"
        />
        <CustomButton
          text={i18n.t('createCV')}
          marginBottom="8%"
          onPress={createCVPress}
        />
      </View>
    </View>
  );
};

export default Register;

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
