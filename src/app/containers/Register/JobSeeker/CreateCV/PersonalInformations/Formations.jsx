import React, {useState} from "react";
import {StyleSheet, View} from "react-native";

import CustomButton from "../../../../../components/Buttons/CustomButton";

import GLOBALS from "../../../../../../../constants";

import CustomTextInput from "../../../../../components/TextInput/CustomTextInput";

import WaveTopBar from "../../../../../components/WaveTopBar";
import Title from "../../../../../components/Title/Title";
import PlusButton from "../../../../../components/Buttons/PlusButton";
import { ScrollView } from "react-native-gesture-handler";


export default function Formations({navigation}) {
    const [titleOfFormation, setTitleOfFormation] = useState({value: "", error: ""});
    const [where, setWhere] = useState({value: "", error: ""});
    const [fromDate, setFromDate] = useState({value: "", error: ""});
    const [toDate, setToDate] = useState({value: "", error: ""});

    const onNavigationPress = async () => {
        navigation.navigate("GlobalInformations");
    }

    const onNextPress = async () => {
        navigation.navigate("Experience");
    }

    return (
        <View style={styles.container}>
            <WaveTopBar text="informations personnelles" title="Créer un CV" onPress={onNavigationPress}/>
            <View style={styles.informationsView}>
                <Title title="Formations" text="(de la plus récente à la plus ancienne)"/>
                <View style={styles.inputViews}>
                    <CustomTextInput
                        style={styles.inputView}
                        value={titleOfFormation}
                        onChangeText={(text) => setTitleOfFormation({value: text, error: ""})}
                        placeholder="Titre"
                    />
                    <CustomTextInput
                        style={styles.inputView}
                        value={where}
                        onChangeText={(text) => setWhere({value: text, error: ""})}
                        placeholder="Où ?"
                    />
                    <View style={styles.row}>
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={fromDate}
                            onChangeText={(text) => setFromDate({value: text, error: ""})}
                            placeholder="De"
                        />
                        <CustomTextInput
                            style={styles.littleInputView}
                            value={toDate}
                            onChangeText={(text) => setToDate({value: text, error: ""})}
                            placeholder="À"
                        />
                    </View>
                </View>
                <PlusButton />
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color="#fff"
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
        marginTop: "75%",
        alignItems: "center",
        justifyContent: "center",
    },

    inputViews: {
        width: "100%",
        height: "45%",
        marginTop: '10%',
    },

    row: {
        flexDirection: 'row',
        width: "100%",
    },

    littleInputView: {
        width: "30%",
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
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center'
    },
});
