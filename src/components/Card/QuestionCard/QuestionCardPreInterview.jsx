import React from 'react';
import { StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

import CustomCard from '../CustomCard';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.WHITE_05,
    borderColor: COLORS.BLUE_LIGHT,
    borderWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 5,
  },
  question: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.BLACK,
  },
  helper: {
    marginTop: 20,
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    textAlign: 'center',
  },
});

/**
 * This our component used to display the questions during the pre-interview record.
 *
 * @param {Function} t - Define the translate method.
 * @param {string|number} number - Define the number order of the question.
 * @param {string} children - Define the question text.
 */
const QuestionCardPreInterview = ({ t, number, children }) => (
  <CustomCard shadow="none" style={styles.card}>
    <Text style={styles.title}>
      {t('questionNumberColons', { number })}
    </Text>
    <Text style={styles.question}>
      {children}
    </Text>
    <Text style={styles.helper}>
      {/* TODO translate */}
      Pas de panique ! Vous pouvez recommencer si besoin !
    </Text>
  </CustomCard>
);

export default QuestionCardPreInterview;
