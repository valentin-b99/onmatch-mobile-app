import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';
import PlusButton from '../../../../../components/Buttons/PlusButton';
import { ScrollView } from 'react-native-gesture-handler';

import i18n from 'i18n-js';

export default function Formations({ navigation }) {
    const [titleOfFormation, setTitleOfFormation] = useState({ value: '', error: '' });
    const [where, setWhere] = useState({ value: '', error: '' });
    const [fromDate, setFromDate] = useState({ value: '', error: '' });
    const [toDate, setToDate] = useState({ value: '', error: '' });
    const [company, setCompany] = useState({ value: '', error: '' });
    const [description, setDescription] = useState({ value: '', error: '' });



    const onNavigationPress = async () => {
        navigation.navigate('Etudes');
    };

    const onNextPress = async () => {
        navigation.navigate('SaveFormations');
    };

    return (
        <ScrollView>
            <View style={styles.container} >
            <WaveTopBar text="informations personnelles" title="Créer un CV" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title={i18n.t('formation')} text={i18n.t('FromNewestToOldest')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={titleOfFormation}
                        onChangeText={(text) => setTitleOfFormation({ value: text, error: '' })}
                        placeholder={i18n.t('jobTitle')}
                    />
                    <CustomTextInput
                        style={styles.inputView}
                        value={company}
                        onChangeText={text => setCompany({ value: text, error: '' })}
                        placeholder="Entreprise"
                    />
                     <CustomTextInput
                        style={styles.inputView}
                        value={where}
                        onChangeText={(text) => setWhere({ value: text, error: '' })}
                        placeholder={i18n.t('where')}
                    />
                    <View style={styles.row}>
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={fromDate}
                            onChangeText={(text) => setFromDate({ value: text, error: '' })}
                            placeholder={i18n.t('from')}
                        />
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={toDate}
                            onChangeText={(text) => setToDate({ value: text, error: '' })}
                            placeholder={i18n.t('to')}
                        />
                    </View>
                </View>
                <PlusButton />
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
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 200,
        flex: 1,
      },

    informationsView: {
        marginTop: '75%',
        alignItems: 'center',
        justifyContent: 'center',
    },

    inputViews: {
        width: '100%',
        height: '45%',
        marginTop: '10%',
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
