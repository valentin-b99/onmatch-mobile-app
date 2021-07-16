import React, { useState } from "react";
import { TextInput, TouchableOpacity } from "react-native";
import { StyleSheet, Text, View } from "react-native";

import CustomButton from "../../components/Buttons/CustomButton";
import OvalTopBar from "../../components/OvalTopBar";

import GLOBALS from "../../../../constants";


import CustomTextInput from "../../components/TextInput/CustomTextInput";

export default function Login({ navigation }) {
  const [email, setEmail] = useState({ value: "", error: "" });
  const [password, setPassword] = useState({ value: "", error: "" });

  const onNavigationPress = async () => {
    navigation.navigate("Welcome");
  }
  return (
    <View style={styles.container}>
      <OvalTopBar text="Bon Retour" onPress={onNavigationPress} />
      <View style={styles.inputViews}>
        <CustomTextInput
          style={styles.inputView}
          value={email}
          onChangeText={(text) => setEmail({ value: text, error: "" })}
          placeholder="Email"
          email={true}
        />
        <CustomTextInput
          style={styles.inputView}
          value={password}
          onChangeText={(text) => setPassword({ value: text, error: "" })}
          placeholder="Mot de passe"
          done
          password={true}
        />
        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonView}>
        <CustomButton
          backgroundColor={GLOBALS.COLOR.PRIMARY}
          color="#fff"
          text="Se connecter"
          marginBottom="1%"
        />
        <CustomButton
          backgroundColor=""
          color={GLOBALS.COLOR.PRIMARY}
          text="Pas encore enregistré ?"
          fontSize={13}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  inputViews: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "45%",
  },

  inputView: {
    alignSelf: 'stretch',
    padding: 5,
    marginLeft: '10%',
    borderBottomColor: '#000',
    marginRight: '10%',
    borderBottomWidth: 1,
    marginTop: '7%',
  },

  forgotPassword: {
    width: '50%',
    borderRadius: 10,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: '1%',
    marginLeft: '40%',
  },

  forgotPasswordText: {
    fontSize: 13,
    fontWeight: "bold",
    color: '#004E92',
  },

  buttonView: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "20%",
  },
});
