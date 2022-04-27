import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  text: {
    fontSize: 11,
    color: COLORS.DARK_GREY,
    marginBottom: 10,
  },
  star: {
    color: COLORS.RED,
  },
});

/**
 * This component is used to display the text "fields required".
 *
 * @param {Function} t - Define the translate method.
 * @param {object} style - Define more style if needed.
 */
const RequiredFields = ({ t, style }) => (
  <Text style={[styles.text, style]}>
    <Text style={styles.star}>*&nbsp;</Text>
    {t('common:requiredFields')}
  </Text>
);

export default RequiredFields;
