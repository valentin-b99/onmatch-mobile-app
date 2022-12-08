import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 62,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 4,
    paddingBottom: 4,
    marginLeft: 2,
    marginRight: 2,
  },
  text: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.BLACK,
  },
});

/**
 * This is our custom label component. This one is use for the offers.
 *
 * @param {object|string} children - Define the content of the label
 * @param {object} textStyle - Define more style on the text if needed
 */
const Label = ({ children, textStyle }) => (
  <View style={styles.wrapper}>
    <Text style={[styles.text, textStyle]}>
      {children}
    </Text>
  </View>
);

export default Label;
