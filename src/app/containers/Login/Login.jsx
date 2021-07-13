import React, {useState} from "react";
import { Dimensions,TextInput, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { Entypo } from "@expo/vector-icons";

import CustomButton from "../../components/Buttons/CustomButton";
import Logo from "../../components/Icons/Logo";
import OnMatch from "../../components/Icons/OnMatch";
import OvalTopBar from "../../components/OvalTopBar";

import GLOBALS from "../../../../constants";


export default function Login({ navigation }) {
    const [email, setEmail] = useState({ value: "", error: "" });
    const [password, setPassword] = useState({ value: "", error: "" });

  const onNavigationPress = async () => {
    navigation.navigate("Welcome");
  } 
  return (
    <View style={styles.container}>
      <OvalTopBar text="Bon Retour" onPress={onNavigationPress}/>
      <View style={styles.informations}>
        <View style={styles.inputView}>
          <TextInput
            style={styles.TextInput}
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
            style={styles.TextInput}
            placeholder="Mot de passe"
            placeholderTextColor="#6D6E70"
            returnKeyType="done"
            value={password.value}    
            onChangeText={(text) => setPassword({ value: text, error: "" })}
            errorText={password.error}
            secureTextEntry
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  informations: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "20%",
  },
  logoView: {
    //alignItems: "center",
    height: 40,
    justifyContent: "center",
    top: 0,
    left: 0,
    // marginBottom: "15%",
    // marginTop: "2%",
  },
  inputView: {
    alignSelf: 'stretch',
    padding: 10,
    marginLeft: '10%',
    borderBottomColor:'#000',
    marginRight:'10%',
    borderBottomWidth: 1,
    marginBottom: '4%',
},
TextInput: {
    color:'#000',
},
  buttonView: {
    alignItems: "center",
    justifyContent: "center",
  },
});
