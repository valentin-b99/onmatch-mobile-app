import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';
import PlusButton from '../../../../../components/Buttons/PlusButton';


export default function Experience({ navigation }) {
    const [competence, setCompetence] = useState({ value: '', error: '' });
    const [langue, setLangue] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('Experience');
    };

    const onNextPress = async () => {
        navigation.navigate('Loisir');
    };

    return (
        <View style={styles.container}>
            <WaveTopBar text="informations personnelles" title="S'enregistrer" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title="Compétences"/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={competence}
                        onChangeText={text => setCompetence({ value: text, error: '' })}
                        placeholder="Développeur web"
                    />
                </View>
                <PlusButton/>
                <Title title="Langue"/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={langue}
                        onChangeText={text => setLangue({ value: text, error: '' })}
                        placeholder="Anglais"
                    />
                </View>
                <PlusButton />
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color={GLOBALS.DEFAULT_COLOR.WHITE}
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

    informationsView: {
        marginTop: '90%',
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
        marginTop: '7%',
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
