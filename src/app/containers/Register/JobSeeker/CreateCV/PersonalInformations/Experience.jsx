import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';

import i18n from 'i18n-js';

export default function Experience({navigation}) {
    const [position, setPosition] = useState({ value: '', error: '' });
    const [workTitle, setWorkTitle] = useState({ value: '', error: '' });
    const [where, setWhere] = useState({ value: '', error: '' });
    const [fromDate, setFromDate] = useState({ value: '', error: '' });
    const [toDate, setToDate] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('Formations');
    };

    const onNextPress = async () => {
        navigation.navigate('Competence');
    };

    return (
        <View style={styles.container}>
            <WaveTopBar text={i18n.t('personalInformation')} title={i18n.t('createCV')} onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title={i18n.t('experiences')} text={i18n.t('fromNewestToOldest')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={position}
                        onChangeText={text => setPosition({ value: text, error: '' })}
                        placeholder={i18n.t('jobHeld')}
                    />
                    <CustomTextInput
                        style={styles.inputView}
                        value={where}
                        onChangeText={text => setWhere({ value: text, error: '' })}
                        placeholder={i18n.t('where')}
                    />
                    <CustomTextInput
                        style={styles.inputView}
                        value={workTitle}
                        onChangeText={text => setWorkTitle({ value: text, error: '' })}
                        placeholder={i18n.t('jobTitle')}
                    />
                    <View style={styles.row}>
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={fromDate}
                            onChangeText={text => setFromDate({ value: text, error: '' })}
                            placeholder={i18n.t('from')}
                        />
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={toDate}
                            onChangeText={text => setToDate({ value: text, error: '' })}
                            placeholder={i18n.t('to')}
                        />
                    </View>
                </View>
            </View>
            <View style={styles.buttonView}>
                <Text style={{ color: "blue", fontWeight: "bold", alignItems: 'center',
            justifyContent: 'center',
                marginTop: '15%',}}>
                        Sauvegarder
                </Text>
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color={GLOBALS.DEFAULT_COLOR.WHITE}
                    text={i18n.t('next')}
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

    informationsView: {
        marginTop: '80%',
        alignItems: 'center',
        justifyContent: 'center',
        height: '40%',
    },

    inputViews: {
        width: '100%',
        marginTop: '5%',
    },

    row: {
        flexDirection: 'row',
        width: '100%',
    },

    littleInputView: {
        width: '30%',
        alignSelf: 'stretch',
        padding: 5,
        marginLeft: '10%',
        borderBottomColor: GLOBALS.COLOR.PRIMARY,
        marginRight: '10%',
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
        position: 'absolute', 
        left: 0,
        right: 0,
        bottom: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
});
