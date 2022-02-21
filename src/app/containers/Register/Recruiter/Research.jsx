import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import CustomButton from '../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../constants';

import CustomTextInput from '../../../components/TextInput/CustomTextInput';


import WaveTopBar from '../../../components/WaveTopBar';
import Title from '../../../components/Title/Title';

import i18n from 'i18n-js';

export default function Experience({ navigation }) {
    const [position, setPosition] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('FewInformations');
    };

    const onNextPress = async () => {
        navigation.navigate('BottomBarRecruiter');
    };

    return (
        <View style={styles.container}>
            <WaveTopBar text={i18n.t('personnalInformation')} title="S'enregistrer" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title={i18n.t('whatSearch')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={position}
                        onChangeText={text => setPosition({ value: text, error: '' })}
                        placeholder={i18n.t('job')}
                    />
                </View>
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
