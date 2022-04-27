import React from 'react';
import moment from 'moment';
import { Text } from 'react-native';

export const LONG_DATE_HOUR = 'longDateHour';
export const LONG_DATE = 'longDate';
export const SHORT_DATE_HOUR = 'shortDateHour';
export const SHORT_DATE = 'shortDate';

const lowerCaseTransform = (text, lowerCaseFistLetter) => !lowerCaseFistLetter ? text : text.toLowerCase();

export const dateFromNow = (date, t, format = LONG_DATE_HOUR, lowerCaseFistLetter = false) => {
  const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

  if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
    return date.toString();
  }

  if (momentDate.isBefore(moment().subtract(7, 'days'))) {
    return lowerCaseTransform(momentDate.format(t(`common:dateFormat.${format}`)), lowerCaseFistLetter);
  }
  const str = momentDate.fromNow();
  return lowerCaseTransform(str.charAt(0).toUpperCase() + str.slice(1), lowerCaseFistLetter);
};

/**
 * This component allow you to transform a date to a good readable text component.
 *
 * @param {string|Date} date - Define the date to transform in text.
 * @param {Function} t - Define the translate method.
 * @param {string} format - Define the format of the date.
 * @param {boolean} lowerCaseFistLetter - Define if the fist letter should be in lower case.
 */
const DateFromNowText = ({ date, t, format = LONG_DATE_HOUR, lowerCaseFistLetter = false }) => (
  <Text>{dateFromNow(date, t, format, lowerCaseFistLetter)}</Text>
);

export default DateFromNowText;
