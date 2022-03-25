import React from 'react';
import moment from 'moment';
import { Text } from 'react-native';

// TODO locale
const DATE_FORMAT_MAPPING = {
  longDateHour: '[Le] D MMMM YYYY [à] HH:mm',
  longDate: '[Le] D MMMM YYYY',
  shortDateHour: '[Le] DD/MM/YYYY [à] HH:mm',
  shortDate: '[Le] DD/MM/YYYY',
};

const lowerCaseTransform = (text, lowerCaseFistLetter) => !lowerCaseFistLetter ? text : text.toLowerCase();

/**
 * This component allow you to transform a date to a good readable text component.
 *
 * @param {string|Date} date - Define the date to transform in text.
 * @param {string} format - Define the format of the date.
 * @param {boolean} lowerCaseFistLetter - Define if the fist letter should be in lower case.
 */
const DateFromNowText = ({ date, format = 'longDateHour', lowerCaseFistLetter = false }) => {
  const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

  if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
    return <Text>{date.toString()}</Text>;
  }

  if (momentDate.isBefore(moment().subtract(7, 'days'))) {
    return (
      <Text>{lowerCaseTransform(momentDate.format(DATE_FORMAT_MAPPING[format] || format), lowerCaseFistLetter)}</Text>
    );
  }
  const str = momentDate.fromNow();
  return <Text>{lowerCaseTransform(str.charAt(0).toUpperCase() + str.slice(1), lowerCaseFistLetter)}</Text>;
};

export default DateFromNowText;
