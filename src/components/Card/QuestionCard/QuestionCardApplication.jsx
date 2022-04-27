import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Entypo } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import CustomCard from '../CustomCard';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'column',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 5,
  },
  question: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.BLACK,
  },
});

/**
 * This our component used to display the pre-interview questions answered.
 *
 * @param {Function} t - Define the translate method.
 * @param {string|number} number - Define the number order of the question.
 * @param {string} children - Define the question text.
 * @param {Function} onPress - Define the action when the card is press.
 */
const QuestionCardApplication = ({ t, number, children, onPress }) => (
  <CustomCard onPress={onPress} style={styles.card}>
    <View style={styles.left}>
      <Text style={styles.title}>
        {t('common:questionNumber', { number })}
      </Text>
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.question}>
        {children}
      </Text>
    </View>
    <Entypo name="controller-play" size={50} color={COLORS.BLUE_LIGHT} />
  </CustomCard>
);

export default QuestionCardApplication;
