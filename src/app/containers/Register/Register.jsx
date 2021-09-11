import React, { useState } from "react";
import { TextInput, TouchableOpacity } from "react-native";
import { StyleSheet, Text, View } from "react-native";

import CustomButton from "../../components/Buttons/CustomButton";
import OvalTopBar from "../../components/OvalTopBar";

import GLOBALS from "../../../../constants";

import CustomTextInput from "../../components/TextInput/CustomTextInput";


export default function Register({ navigation }) {
  const [email, setEmail] = useState({ value: "", error: "" });
  const [password, setPassword] = useState({ value: "", error: "" });
  const [confirmPassword, setConfirmPassword] = useState({ value: "", error: "" });
  const [agreeColor, setAgreeColor] = useState(GLOBALS.DEFAULT_COLOR.WHITE);

  const onTickAgreePress = async () => {
    if (agreeColor === GLOBALS.DEFAULT_COLOR.WHITE) {
      setAgreeColor(GLOBALS.COLOR.PRIMARY);
    } else {
      setAgreeColor(GLOBALS.DEFAULT_COLOR.WHITE);
    }
  }

  const tickStyle = {
    agree: {
      height: 22,
      width: 22,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: GLOBALS.DEFAULT_COLOR.BLACK,
      backgroundColor: agreeColor,
    },
  }

  const onNavigationPress = async () => {
    navigation.navigate("Welcome");
  }

  const alreadyHaveAccountPress = async () => {
    navigation.navigate("Login");
  }

  const onRegisterPress = async () => {
    navigation.navigate("WhoAreYou");
  }

  return (
    <View style={styles.container}>
      <OvalTopBar text="S'enregistrer" onPress={onNavigationPress} />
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
          password={true}
        />
        <CustomTextInput
          style={styles.inputView}
          value={confirmPassword}
          onChangeText={(text) => setConfirmPassword({ value: text, error: "" })}
          placeholder="Confirmer votre mot de passe"
          done
          password={true}
        />
      </View>
      <View style={styles.buttonView}>
        <CustomButton
          backgroundColor={GLOBALS.COLOR.PRIMARY}
          color="#fff"
          text="S'enregistrer"
          marginBottom="8%"
          onPress={onRegisterPress}
        />
        <View style={styles.row}>
          <TouchableOpacity style={tickStyle.agree} onPress={onTickAgreePress} />
          <Text style={{ color: GLOBALS.DEFAULT_COLOR.BLACK, height: 20, marginLeft: 20, marginTop: 3, fontSize: 13 }}>
            J'accepte les conditions
          </Text>
        </View>
        <CustomButton
          backgroundColor=""
          color={GLOBALS.COLOR.PRIMARY}
          text="Vous avez déjà un compte ?"
          fontSize={13}
          onPress={alreadyHaveAccountPress}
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
    marginTop: "30%",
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

  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '8%'
  },
});
