import React from 'react';
import moment from 'moment';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

import CustomCard from './CustomCard';

const styles = StyleSheet.create({
  cardMarginTop: {
    marginTop: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 3,
  },
  details: {
    fontSize: 12,
    color: COLORS.BLACK,
  },
  small: {
    fontSize: 9,
  },
});

/**
 * This is the card of details experiences for job seeker
 *
 * @param {Function} t - Define the translate method.
 * @param {Function} onPress - Define the action of the card when it press.
 * @param {object} longPressBottomModalProps - Define if long time press display a bottom modal and
 *                                             define also the props of the modal. (Same as Custom Card props)
 *                                             Data structure: {
 *                                              title: "Title of the modal",
 *                                              buttons: [
 *                                                ... // normal custon bottom modal button data
 *                                                onPress: this method get one param: "handleClose" to close the modal
 *                                              ]
 *                                             }
 * @param {string} title - Define the title of the experience.
 * @param {string} description - Define the description of the experience.
 * @param {string} company - Define the company of the experience.
 * @param {string} isCurrent - Define if the experience is the current one.
 * @param {string} city - Define the city of the school experience.
 * @param {string} country - Define the country of the school experience.
 * @param {string} fromDate - Define the start date of the experience.
 * @param {string} toDate - Define the end date of the experience.
 */
const ExperienceCard = ({
  t,
  onPress,
  longPressBottomModalProps,
  title,
  description,
  company,
  isCurrent,
  city,
  country,
  fromDate,
  toDate,
}) => (
  <View style={styles.cardMarginTop}>
    <CustomCard
      t={t}
      onPress={onPress}
      longPressBottomModalProps={longPressBottomModalProps}
      longPressBottomModalIcon="trash"
    >
      <Text style={styles.title}>
        {title}
        {isCurrent && (
          <Text style={styles.small}>
            &nbsp;
            {t('common:parenthesis', { text: t('actual') })}
          </Text>
        )}
      </Text>
      <Text ellipsizeMode="tail" style={styles.details}>
        {company}
      </Text>
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.details}>
        {description}
      </Text>
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.details}>
        {t('common:address', { city, country })}
      </Text>
      <Text ellipsizeMode="tail" style={styles.details}>
        {t('common:fromDateToDate', {
          fromDate: moment(fromDate).format(t('common:dateFormat.shortDateOnly')),
          toDate: moment(toDate).format(t('common:dateFormat.shortDateOnly')),
        })}
      </Text>
    </CustomCard>
  </View>
);

export default ExperienceCard;
