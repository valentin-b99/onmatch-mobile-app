import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';
import PlusButton from '../../../../../components/Buttons/PlusButton';

import i18n from 'i18n-js';

export default function Experience({ navigation }) {
    const [titre, setTitre] = useState({ value: '', error: '' });
    const [description, setDescription] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('Competence');
    };

    const onNextPress = async () => {
        navigation.navigate('');
    };

    return (
        <View style={styles.container}>
            <WaveTopBar text={i18n.t('personalInformation')} title={i18n.t('createCV')} onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title={i18n.t('hobbies')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={titre}
                        onChangeText={text => setTitre({ value: text, error: '' })}
                        placeholder={i18n.t('surname')}
                    />
                </View>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.secondInputView}
                        value={description}
                        onChangeText={text => setDescription({ value: text, error: '' })}
                        placeholder={i18n.t('describe')}
                    />
                </View>
                <PlusButton />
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
        padding: 5,
        marginLeft: '10%',
        borderBottomColor: GLOBALS.COLOR.PRIMARY,
        marginRight: '10%',
        borderBottomWidth: 1,
        marginTop: '15%',
    },
    secondInputView: {
        alignSelf: 'stretch',
        padding: 5,
        marginLeft: '10%',
        borderBottomColor: GLOBALS.COLOR.PRIMARY,
        marginRight: '10%',
        borderBottomWidth: 1,
        marginTop: '15%',
    },

    buttonView: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
