import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet, View } from 'react-native';

import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';

import CustomTextInput from '../../../components/TextInput/CustomTextInput';
import i18n from 'i18n-js';

export default function PersonalInformations({ navigation }) {
  const [firstName, setFirstName] = useState({ value: '', error: '' });
  const [lastName, setLastName] = useState({ value: '', error: '' });
  const [dateOfBirth, setDateOfBirth] = useState({ value: '', error: '' });

  const onNavigationPress = async () => {
    navigation.navigate('WhoAreYou');
  };

  const onNextPress = async () => {
    navigation.navigate('DoYouHaveCv');
  };

  return (
    <View style={styles.container}>
      <OvalTopBar text={i18n.t('register')} onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <CustomTextInput
          style={styles.firstInputView}
          value={firstName}
          onChangeText={text => setFirstName({ value: text, error: '' })}
          placeholder={i18n.t('name')}
        />
        <TouchableOpacity style={styles.photo} />
        <CustomTextInput
          style={styles.inputView}
          value={lastName}
          onChangeText={text => setLastName({ value: text, error: '' })}
          placeholder={i18n.t('surname')}
        />
        <CustomTextInput
          style={styles.inputView}
          value={dateOfBirth}
          onChangeText={text => setDateOfBirth({ value: text, error: '' })}
          done
          placeholder={i18n.t('dateOfBirth')}
        />
      </View>
      <View style={styles.buttonView}>
        <CustomButton
          backgroundColor={GLOBALS.COLOR.PRIMARY}
          color="#fff"
          text="Suivant"
          onPress={onNextPress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  inputViews: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '40%',
  },

  photo: {
    position: 'absolute',
    top: '-15%',
    left: '60%',
    height: 100,
    width: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: GLOBALS.DEFAULT_COLOR.BLACK,
    backgroundColor: GLOBALS.DEFAULT_COLOR.WHITE,
  },

  firstInputView: {
    alignSelf: 'stretch',
    padding: 5,
    marginLeft: '10%',
    borderBottomColor: GLOBALS.COLOR.PRIMARY,
    width: '40%',
    borderBottomWidth: 1,
    marginTop: '7%',
  },

  inputView: {
    alignSelf: 'stretch',
    padding: 5,
    marginLeft: '10%',
    borderBottomColor: GLOBALS.COLOR.PRIMARY,
    marginRight: '10%',
    borderBottomWidth: 1,
    marginTop: '7%',
  },

  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '15%',
  },
});
