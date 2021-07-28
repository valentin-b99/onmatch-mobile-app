import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import * as actions from "./_redux/counterActions";
import { shallowEqual, useDispatch, useSelector } from "react-redux";

function CounterApp(props) {
  const dispatch = useDispatch();
  const { counter } = useSelector(
    (state) => ({
      counter: state.counter.counter,
    }),
    shallowEqual
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => {
            dispatch(actions.multtenCounter());
          }}
        >
          <Text style={{ fontSize: 20 }}>Increase</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 20 }}>{counter}</Text>
        <TouchableOpacity
          onPress={() => {
            dispatch(actions.decreaseCounter());
          }}
        >
          <Text style={{ fontSize: 20 }}>Decrease</Text>
        </TouchableOpacity>
        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    width: 200,
    justifyContent: "space-around",
  },
});

export default CounterApp;
