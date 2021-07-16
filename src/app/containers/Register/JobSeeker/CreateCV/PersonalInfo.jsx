import React, { useState } from "react";
import { Text, TouchableOpacity, ScrollView, Dimensions, StyleSheet, View } from "react-native";

import CustomButton from "../../../../components/Buttons/CustomButton";

import GLOBALS from "../../../../../../constants";

import CustomTextInput from "../../../../components/TextInput/CustomTextInput";

import WaveBar from "../../../../components/Icons/WaveBar"
import { Entypo } from "@expo/vector-icons";

export function WaveTopBar({ title = "", text = "", onPress = () => null }) {
    const windowWidth = Dimensions.get("window").width;
    const windowHeight = Dimensions.get("window").height;

    const ovalShape = {
        position: "absolute",
        // height: windowHeight * 0.7,
        // width: windowWidth * 1.3,
        // borderRadius: 260,
        top: 0,
        left: 0,
        // transform: [{ scaleX: 1.2 }],
    };

    const textPos = {
        position: "absolute",
        justifyContent: "center",
        height: "30%",
        top: windowHeight * 0.12,
        left: windowWidth * 0.08,
    };

    const returnButton = {
        position: "absolute",
        top: windowHeight * 0.05,
        left: windowWidth * 0.01,
    };

    return (
        <View style={ovalShape}>
            <WaveBar height={350} width={windowWidth} />
            <TouchableOpacity
                onPress={onPress}
                style={returnButton}
                activeOpacity={0.7}
            >
                <Entypo name="chevron-left" size={32} color="#fff" />
            </TouchableOpacity>
            <View style={textPos}>
                <Text
                    style={{
                        fontSize: 50,
                        fontWeight: "bold",
                        color: "#fff",
                    }}
                >
                    OnMatch.
                </Text>
                <Text
                    style={{
                        fontSize: 36,
                        fontWeight: "bold",
                        color: "#ffffffAF",
                    }}
                >
                    {title}
                </Text>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold",
                        marginTop: 15,
                        color: "#ffffffAF",
                    }}
                >
                    {text}
                </Text>
            </View>
        </View>
    );
}


export default function PersonalInformations({ navigation }) {
    const [workTitle, setWorkTitle] = useState({ value: "", error: "" });
    const [aboutMe, setAboutMe] = useState({ value: "", error: "" });
    const [contactMail, setContactMail] = useState({ value: "", error: "" });
    const [phoneNumber, setPhoneNumber] = useState({ value: "", error: "" });
    const [adresse, setAdresse] = useState({ value: "", error: "" });
    const [city, setCity] = useState({ value: "", error: "" });
    const [country, setCountry] = useState({ value: "", error: "" });
    const [licence, setLicence] = useState({ value: "", error: "" });
    const [linkedin, setLinkedin] = useState({ value: "", error: "" });
    const [webSite, setWebSite] = useState({ value: "", error: "" });

    const onNavigationPress = async () => {
        navigation.navigate("DoYouHaveCV");
    }

    const onNextPress = async () => {
        navigation.navigate("");
    }

    return (
        <ScrollView style={styles.container}>
            <WaveTopBar text="informations personnelles" title="Créer un CV" />
            <View style={styles.inputViews}>
                <CustomTextInput
                    style={styles.inputView}
                    value={workTitle}
                    onChangeText={(text) => setWorkTitle({ value: text, error: "" })}
                    placeholder="Titre de travail"
                />

                <CustomTextInput
                    style={styles.inputView}
                    value={aboutMe}
                    onChangeText={(text) => setAboutMe({ value: text, error: "" })}
                    placeholder="À propos de moi"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={contactMail}
                    onChangeText={(text) => setContactMail({ value: text, error: "" })}
                    mail={true}
                    placeholder="Email de contact"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={phoneNumber}
                    onChangeText={(text) => setPhoneNumber({ value: text, error: "" })}
                    placeholder="Numéro de téléphone"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={adresse}
                    onChangeText={(text) => setAdresse({ value: text, error: "" })}
                    placeholder="Adresse"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={city}
                    onChangeText={(text) => setCity({ value: text, error: "" })}
                    placeholder="Ville"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={country}
                    onChangeText={(text) => setCountry({ value: text, error: "" })}
                    placeholder="Pays"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={licence}
                    onChangeText={(text) => setLicence({ value: text, error: "" })}
                    placeholder="Permis"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={linkedin}
                    onChangeText={(text) => setLinkedin({ value: text, error: "" })}
                    placeholder="Linkedin"
                />
                <CustomTextInput
                    style={styles.inputView}
                    value={webSite}
                    onChangeText={(text) => setWebSite({ value: text, error: "" })}
                    placeholder="Site web"
                    done
                />
            </View>
            <View style={styles.buttonView}>
                <CustomButton
                    backgroundColor={GLOBALS.COLOR.PRIMARY}
                    color="#fff"
                    text="Suivant"
                    onPress={onNextPress}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    inputViews: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: "80%",
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    photo: {
        position: "absolute",
        top: '-15%',
        left: '60%',
        height: 100,
        width: 100,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: '#000',
        backgroundColor: '#fff',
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
        padding: 5,
        marginLeft: '10%',
        borderBottomColor: GLOBALS.COLOR.PRIMARY,
        marginRight: '10%',
        borderBottomWidth: 1,
        marginTop: '7%',
    },

    buttonView: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: "15%",
    },
});
