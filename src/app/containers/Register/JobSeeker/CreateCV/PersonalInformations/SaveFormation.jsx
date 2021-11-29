import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';
import PlusButton from '../../../../../components/Buttons/PlusButton';
import { ScrollView } from 'react-native-gesture-handler';


export default function Formations({ navigation }) {
    const [titleOfFormation, setTitleOfFormation] = useState({ value: '', error: '' });
    const [where, setWhere] = useState({ value: '', error: '' });
    const [fromDate, setFromDate] = useState({ value: '', error: '' });
    const [toDate, setToDate] = useState({ value: '', error: '' });
    const [company, setCompany] = useState({ value: '', error: '' });
    const [description, setDescription] = useState({ value: '', error: '' });



    const onNavigationPress = async () => {
        navigation.navigate('Formations');
    };

    const onNextPress = async () => {
        navigation.navigate('Competence');
    };

    return (
        <ScrollView>
            <View style={styles.container} >
            <WaveTopBar text="informations personnelles" title="Créer un CV" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title="Formations" text="(de la plus récente à la plus ancienne)"/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={titleOfFormation}
                        onChangeText={text => setTitleOfFormation({ value: text, error: '' })}
                        placeholder="Intitulé du poste"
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
                        onChangeText={text => setWhere({ value: text, error: '' })}
                        placeholder="Ville"
                    />
                    <Title title="Depuis"/>

                        <View style={styles.row}>
                            <CustomTextInput
                                style={styles.littleInputView}
                                value={fromDate}
                                onChangeText={text => setFromDate({ value: text, error: '' })}
                                placeholder="Mois"
                            />
                            <CustomTextInput
                                style={styles.littleInputView}
                                value={toDate}
                                onChangeText={text => setToDate({ value: text, error: '' })}
                                placeholder="Année"
                            />
                    
                    
                         </View>
                    <Title title="Depuis"/>

                        <View style={styles.row}>
                            <CustomTextInput
                                style={styles.littleInputView}
                                value={fromDate}
                                onChangeText={text => setFromDate({ value: text, error: '' })}
                                placeholder="Mois"
                            />
                            <CustomTextInput
                                style={styles.littleInputView}
                                value={toDate}
                                onChangeText={text => setToDate({ value: text, error: '' })}
                                placeholder="Année"
                            />
                        </View>

                    <CustomTextInput
                        style={styles.inputView}
                        value={description}
                        onChangeText={text => setDescription({ value: text, error: '' })}
                        placeholder="Description"
                    />
                </View>
                <PlusButton />
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color={GLOBALS.DEFAULT_COLOR.WHITE}
                    text="Continuer"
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
