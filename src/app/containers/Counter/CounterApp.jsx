import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import COLORS from 'constants/colors';
import * as actions from './_redux/counterActions';

const CounterApp = () => {
  const dispatch = useDispatch();
  const { counter } = useSelector(
    state => ({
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
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    width: 200,
    justifyContent: 'space-around',
  },
});

export default CounterApp;
