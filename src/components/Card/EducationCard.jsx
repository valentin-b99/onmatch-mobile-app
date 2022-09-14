import React from 'react';
import moment from 'moment';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

import CustomCard from './CustomCard';

const styles = StyleSheet.create({
  cardMarginTop: {
    marginTop: 15,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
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
 * @param {string} title - Define the title of the education.
 * @param {string} domain - Define the domain of the education.
 * @param {string} school - Define the school of the education.
 * @param {string} isCurrent - Define if the education is the current one.
 * @param {string} city - Define the city of the school education.
 * @param {string} country - Define the country of the school education.
 * @param {string} fromDate - Define the start date of the education.
 * @param {string} toDate - Define the end date of the education.
 */
const EducationCard = ({
  t,
  onPress,
  longPressBottomModalProps,
  title,
  domain,
  school,
  isCurrent,
  city,
  country,
  fromDate,
  toDate,
}) => (
  <CustomCard
    t={t}
    onPress={onPress}
    longPressBottomModalProps={longPressBottomModalProps}
    style={styles.cardMarginTop}
  >
    <View style={styles.topLine}>
      <Text style={styles.title}>
        {title}
        {isCurrent && (
          <Text style={styles.small}>
            {t('common:parenthesis', { text: t('actual') })}
          </Text>
        )}
      </Text>
      <Text ellipsizeMode="tail" style={styles.details}>
        {t('school', { school, domain })}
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
    </View>
  </CustomCard>
);

export default EducationCard;
