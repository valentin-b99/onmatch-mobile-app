import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 5,
    paddingHorizontal: 15,
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.BLUE,
  },
  text: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    color: COLORS.BLUE,
    fontWeight: 'bold',
    marginTop: -10,
    paddingHorizontal: 8,
  },
});

const NewMessageLine = ({ t }) => (
  <View style={styles.wrapper}>
    <View style={styles.line} />
    <Text style={styles.text}>{t('newMessages')}</Text>
  </View>
);

export default NewMessageLine;
