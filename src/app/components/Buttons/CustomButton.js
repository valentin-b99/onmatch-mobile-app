import React from "react";
import { Text, TouchableOpacity } from "react-native";

import GLOBALS from "../../../../constants";

export default function CustomButton({
  backgroundColor = "#fff",
  color = GLOBALS.COLOR.PRIMARY,
  text = "",
  height = 50,
  width = "80%",
  onPress = () => null,
}) {
  const style = {
    customButton: {
      width: width,
      borderRadius: 50,
      height: height,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: backgroundColor,
      marginBottom: "7%",
    },
    textButton: {
      color: color,
      fontSize: 18,
      fontWeight: "bold",
    },
  };

  return (
    <TouchableOpacity style={style.customButton} onPress={onPress}>
      <Text style={style.textButton}>{text}</Text>
    </TouchableOpacity>
  );
}
