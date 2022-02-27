import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, View, ScrollView } from 'react-native';

import i18n from 'i18n-js';
import CustomButton from '../../../components/Buttons/CustomButton';
import OvalTopBar from '../../../components/OvalTopBar';

import GLOBALS from '../../../../../constants';
import CustomTextInput from '../../../components/TextInput/CustomTextInput';


const FewInformations = ({ navigation }) => {
  const [firstName, setFirstName] = useState({ value: '', error: '' });
  const [lastName, setLastName] = useState({ value: '', error: '' });
  const [companyName, setCompanyName] = useState({ value: '', error: '' });
  const [address, setAddress] = useState({ value: '', error: '' });
  const [city, setCity] = useState({ value: '', error: '' });

  const onNavigationPress = async () => {
    navigation.navigate('WhoAreYou');
  };

  const onNextPress = async () => {
    navigation.navigate('Research');
  };

  return (
    <ScrollView style={styles.container}>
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
          value={companyName}
          onChangeText={text => setCompanyName({ value: text, error: '' })}
          done
          placeholder={i18n.t('companyName')}
        />
        <CustomTextInput
          style={styles.inputView}
          value={address}
          onChangeText={text => setAddress({ value: text, error: '' })}
          done
          placeholder={i18n.t('address')}
        />
        <CustomTextInput
          style={styles.inputView}
          value={city}
          onChangeText={text => setCity({ value: text, error: '' })}
          done
          placeholder={i18n.t('city')}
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
    </ScrollView>
  );
};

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
    top: '-5%',
    left: '60%',
    height: 100,
    width: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: GLOBALS.DEFAULT_COLOR.BLACK,
    backgroundColor: GLOBALS.DEFAULT_COLOR.WHITE,
  },

  firstInputView: {
    backgroundColor: '#DCDCDC',
    alignSelf: 'stretch',
    padding: 5,
    marginLeft: '10%',
    borderBottomColor: GLOBALS.COLOR.PRIMARY,
    width: '40%',
    borderBottomWidth: 1,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  inputView: {
    alignSelf: 'stretch',
    backgroundColor: '#DCDCDC',
    padding: 15,
    marginLeft: '10%',
    borderBottomColor: GLOBALS.COLOR.PRIMARY,
    marginRight: '10%',
    borderBottomWidth: 1,
    marginTop: '7%',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },

  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '15%',
    marginBottom: '35%',
  },
});

export default FewInformations;
