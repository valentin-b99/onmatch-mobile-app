import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';
import OvalTopBar from '../../../../../components/OvalTopBar';



const Etudes = ({ navigation }) => {
  const [firstName, setFirstName] = useState({ value: '', error: '' });
  const [lastName, setLastName] = useState({ value: '', error: '' });
  const [country, setCountry] = useState({ value: '', error: '' });
  const [city, setCity] = useState({ value: '', error: '' });
  const [phoneNumber, setPhoneNumber] = useState({ value: '', error: '' });

  const onNavigationPress = async () => {
    navigation.navigate('PersonalInformations');
  };

  const onNextPress = async () => {
    navigation.navigate('Formations');
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <OvalTopBar text="Etudes" onPress={onNavigationPress} />
        <View style={styles.inputViews}>
          <CustomTextInput
            style={styles.firstInputView}
            value={firstName}
            onChangeText={text => setFirstName({ value: text, error: '' })}
            placeholder="Diplome *"
          />
          <CustomTextInput
            style={styles.inputView}
            value={lastName}
            onChangeText={text => setLastName({ value: text, error: '' })}
            placeholder="Domaine d'étude"
          />
          <CustomTextInput
            style={styles.inputView}
            value={country}
            onChangeText={text => setCountry({ value: text, error: '' })}
            done
            placeholder="Etablissement"
          />
          <CustomTextInput
            style={styles.inputView}
            value={city}
            onChangeText={text => setCity({ value: text, error: '' })}
            done
            placeholder="Ville"
          /> 
          <CustomTextInput
            style={styles.inputView}
            value={phoneNumber}
            onChangeText={text => setPhoneNumber({ value: text, error: '' })}
            done
            placeholder="Numéro de Téléphone"
          />

        </View>
        <View style={styles.buttonView}>
          <Text style={{ color: 'blue', fontWeight: 'bold', alignItems: 'center',
            justifyContent: 'center',
            marginTop: '15%' }}>
            Sauvegarder
          </Text>
        </View>
        <View style={styles.buttonView}>
          <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color="#fff"
            text="Continuer"
            onPress={onNextPress}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default Etudes;

const styles = StyleSheet.create({
  container: {
    marginBottom: 200,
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
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '7%',
    marginBottom: '20%',
  },
});
