import React, {useState} from "react";
import { TextInput, TouchableOpacity } from "react-native";
import { StyleSheet, Text, View } from "react-native";

import CustomButton from "../../../components/Buttons/CustomButton";
import OvalTopBar from "../../../components/OvalTopBar";

import GLOBALS from "../../../../../constants";


export default function PersonalInformations({ navigation }) {
  const [firstName, setFirstName] = useState({ value: "", error: "" });
  const [lastName, setLastName] = useState({ value: "", error: "" });
  const [dateOfBirth, setDateOfBirth] = useState({ value: "", error: "" });

  const onNavigationPress = async () => {
    navigation.navigate("WhoAreYou");
  }

  const onNextPress = async () => {

  }

  return (
    <View style={styles.container}>
      <OvalTopBar text="S'enregistrer" onPress={onNavigationPress}/>
      <View style={styles.inputViews}>
        <View style={styles.firstInputView}>
          <TextInput
              style={{color:'#000', fontSize: 18, height: 18}}
              placeholder="Prénom"
              placeholderTextColor="#6D6E70"
              returnKeyType="next"
              value={firstName.value}
              onChangeText={(text) => setFirstName({ value: text, error: "" })}
              errorText={firstName.error}
          />
        </View>

        <TouchableOpacity style={styles.photo}/>

        <View style={styles.inputView}>
          <TextInput
            style={{color:'#000', fontSize: 18,}}
            placeholder="Nom de famille"
            placeholderTextColor="#6D6E70"
            returnKeyType="next"
            value={lastName.value}
            onChangeText={(text) => setLastName({ value: text, error: "" })}
            errorText={lastName.error}
          />
        </View>

        <View style={styles.inputView}>
          <TextInput
              style={{color:'#000', fontSize: 18,}}
              placeholder="Date de naissance"
              placeholderTextColor="#6D6E70"
              returnKeyType="done"
              value={dateOfBirth.value}
              onChangeText={(text) => setDateOfBirth({ value: text, error: "" })}
              errorText={dateOfBirth.error}
          />
        </View>
      </View>
      <View style={styles.buttonView}>
        <CustomButton
            backgroundColor={GLOBALS.COLOR.PRIMARY}
            color="#fff"
            text="Suivant"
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
    marginTop: "40%",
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
    marginRight:'10%',
    borderBottomWidth: 1,
    marginTop: '7%',
  },

  buttonView: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "15%",
  },
});
