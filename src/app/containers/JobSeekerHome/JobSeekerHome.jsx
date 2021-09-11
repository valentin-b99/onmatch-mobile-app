import React from "react";
import { StyleSheet, Text, View } from "react-native";

export function JobSeekerHome({}) {
  return (
     <View style={styles.container}>
       <Text>Bonjour</Text>
     </View>
 )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
