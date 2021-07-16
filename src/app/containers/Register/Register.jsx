import React, {useState} from "react";
import { TextInput, TouchableOpacity } from "react-native";
import { StyleSheet, Text, View } from "react-native";

import CustomButton from "../../components/Buttons/CustomButton";
import OvalTopBar from "../../components/OvalTopBar";

import GLOBALS from "../../../../constants";


export default function Register({ navigation }) {
  const [email, setEmail] = useState({ value: "", error: "" });
  const [password, setPassword] = useState({ value: "", error: "" });
  const [confirmPassword, setConfirmPassword] = useState({ value: "", error: "" });
  const [agreeColor, setAgreeColor] = useState("#fff");

  const onTickAgreePress = async () => {
    if (agreeColor === "#fff") {
      setAgreeColor(GLOBALS.COLOR.PRIMARY);
    } else {
      setAgreeColor("#fff");
    }
  }

  const tickStyle = {
    agree: {
      height: 22,
      width: 22,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: '#000',
      backgroundColor: agreeColor,
    },
  }

  const onNavigationPress = async () => {
    navigation.navigate("Welcome");
  }

  const alreadyHaveAccountPress = async () => {
    navigation.navigate("Login");
  }
  return (
    <View style={styles.container}>
      <OvalTopBar text="S'enregistrer" onPress={onNavigationPress}/>
      <View style={styles.inputViews}>
        <View style={styles.inputView}>
          <TextInput
            style={{color:'#000', fontSize: 18}}
            placeholder="Email"
            placeholderTextColor="#6D6E70"
            returnKeyType="next"
            value={email.value}
            onChangeText={(text) => setEmail({ value: text, error: "" })}
            errorText={email.error}
            autoCapitalize="none"
            autoCompleteType="email"
            textContentType="emailAddress"
            keyboardType="email-address"
            />
        </View>

        <View style={styles.inputView}>
          <TextInput
            style={{color:'#000', fontSize: 18,}}
            placeholder="Mot de passe"
            placeholderTextColor="#6D6E70"
            returnKeyType="done"
            value={password.value}    
            onChangeText={(text) => setPassword({ value: text, error: "" })}
            errorText={password.error}
            secureTextEntry
          />
        </View>

        <View style={styles.inputView}>
          <TextInput
              style={{color:'#000', fontSize: 18,}}
              placeholder="Confirmer votre mot de passe"
              placeholderTextColor="#6D6E70"
              returnKeyType="done"
              value={confirmPassword.value}
              onChangeText={(text) => setConfirmPassword({ value: text, error: "" })}
              errorText={confirmPassword.error}
              secureTextEntry
          />
        </View>
      </View>
      <View style={styles.buttonView}>
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color="#fff"
            text="S'enregistrer"
            marginBottom="8%"
        />
        <View style={styles.row}>
          <TouchableOpacity style={tickStyle.agree} onPress={onTickAgreePress}/>
          <Text style={{color: "#000", height: 20, marginLeft: 20, marginTop: 3}}>I'm agree to the terms and privacy policy</Text>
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
    marginRight:'10%',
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
    color:'#004E92',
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
