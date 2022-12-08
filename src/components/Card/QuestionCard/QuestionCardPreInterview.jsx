import React from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';

import COLORS from 'constants/colors';

import CustomCard from '../CustomCard';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.WHITE_05,
    borderWidth: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 5,
  },
  question: {
    fontSize: 18,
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
 * @param {string} question - Define the question text.
 */
const QuestionCardPreInterview = ({ t, number, question }) => {
  const window = useWindowDimensions();
  const WIDTH = window.width / 1.1;

  const truncateText = (text, size = 50) => {
    if (text.length > size) {
      return text.substring(0, size) + '...';
    }
    return text;
  };

  return (
    <CustomCard shadow="none" style={[styles.card, { maxWidth: WIDTH, minWidth: WIDTH }]}>
      <Text style={styles.title}>
        {t('common:questionNumber', { number })}
      </Text>
      <Text style={styles.question}>
        {truncateText(question, 75)}
      </Text>
      <Text style={styles.helper}>
        {t('dontPanicRetry')}
      </Text>
    </CustomCard>
  );
};

export default QuestionCardPreInterview;
