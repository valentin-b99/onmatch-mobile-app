import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import COLORS from 'constants/colors';


const Title = ({ title, text }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default Title;

const styles = StyleSheet.create({
  container: {
    height: 20,
    width: '80%',
    flexDirection: 'row',
  },
  title: {
    color: COLORS.BLACK,
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    marginLeft: 10,
    marginTop: '2.3%',
    color: COLORS.DARK_GREY,
    fontSize: 9,
    fontWeight: 'bold',
  },
});

