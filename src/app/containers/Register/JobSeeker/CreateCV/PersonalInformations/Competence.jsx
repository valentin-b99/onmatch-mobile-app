import React, {useState} from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';

import CustomButton from '../../../../../components/Buttons/CustomButton';

import GLOBALS from '../../../../../../../constants';

import CustomTextInput from '../../../../../components/TextInput/CustomTextInput';

import WaveTopBar from '../../../../../components/WaveTopBar';
import Title from '../../../../../components/Title/Title';
import PlusButton from '../../../../../components/Buttons/PlusButton';

import i18n from 'i18n-js';

export default function Experience({ navigation }) {
    const [competence, setCompetence] = useState({ value: '', error: '' });
    const [langue, setLangue] = useState({ value: '', error: '' });

    const onNavigationPress = async () => {
        navigation.navigate('SaveFormations');
    };

    const onNextPress = async () => {
        navigation.navigate('BottomBarJobSeeker');
    };

    return (
        <ScrollView>
        <View style={styles.container}>
            <WaveTopBar text={i18n.t('personalInformation')} title="S'enregistrer" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title={i18n.t('skills')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={competence}
                        onChangeText={text => setCompetence({ value: text, error: "" })}
                        placeholder={i18n.t('webDeveloper')}
                    />
                </View>
                <PlusButton/>
                <Title title={i18n.t('language')}/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={langue}
                        onChangeText={text => setLangue({ value: text, error: "" })}
                        placeholder="ex: English"
                    />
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
