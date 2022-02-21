import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import i18n from 'i18n-js';

export default function PersonalInformations({ navigation }) {
    const [workTitle, setWorkTitle] = useState({ value: '', error: '' });
    const [aboutMe, setAboutMe] = useState({ value: '', error: '' });
    const [contactMail, setContactMail] = useState({ value: '', error: '' });
    const [phoneNumber, setPhoneNumber] = useState({ value: '', error: '' });
    const [adresse, setAdresse] = useState({ value: '', error: '' });
    const [city, setCity] = useState({ value: '', error: '' });
    const [country, setCountry] = useState({ value: '', error: '' });
    const [licence, setLicence] = useState({ value: '', error: '' });
    const [linkedin, setLinkedin] = useState({ value: '', error: '' });
    const [webSite, setWebSite] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('DoYouHaveCv');
    };

    const onNextPress = async () => {
        navigation.navigate('Formations');
    };

    return (
        <ScrollView style={styles.container}>
            <WaveTopBar text={i18n.t('personalInformation')} title={i18n.t('createCV')} onPress={onNavigationPress} />
            <View style={styles.inputViews}>
                <CustomTextInput
                    style={styles.inputView}
                    value={workTitle}
                    onChangeText={(text) => setWorkTitle({ value: text, error: '' })}
                    placeholder={i18n.t('jobHeld')}
                />

                <CustomTextInput
                    style={styles.inputView}
                    value={aboutMe}
                    onChangeText={(text) => setAboutMe({ value: text, error: '' })}
                    placeholder={i18n.t('aboutMe')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={contactMail}
                    onChangeText={text => setContactMail({ value: text, error: '' })}
                    mail={true}
                    placeholder={i18n.t('email')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={phoneNumber}
                    onChangeText={text => setPhoneNumber({ value: text, error: '' })}
                    placeholder={i18n.t('phoneNumber')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={adresse}
                    onChangeText={text => setAdresse({ value: text, error: '' })}
                    placeholder={i18n.t('address')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={city}
                    onChangeText={text => setCity({ value: text, error: '' })}
                    placeholder={i18n.t('city')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={country}
                    onChangeText={text => setCountry({ value: text, error: '' })}
                    placeholder={i18n.t('country')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={licence}
                    onChangeText={text => setLicence({ value: text, error: '' })}
                    placeholder={i18n.t('permis')}
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={linkedin}
                    onChangeText={text => setLinkedin({ value: text, error: '' })}
                    placeholder="Linkedin"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={webSite}
                    onChangeText={text => setWebSite({ value: text, error: '' })}
                    placeholder={i18n.t('website')}
                    done
                />
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color="#fff"
                    text={i18n.t('next')}
                    onPress={onNextPress}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 200,
        flex: 1,
      },

    inputViews: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: '80%',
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
    },
});
