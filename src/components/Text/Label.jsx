import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 62,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 4,
    paddingBottom: 4,
  },
  text: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.BLACK,
  },
});

const Label = ({ children }) => (
  <View style={styles.wrapper}>
    <Text style={styles.text}>
      {children}
    </Text>
  </View>
);

export default Label;
