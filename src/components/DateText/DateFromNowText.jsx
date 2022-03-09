import React from 'react';
import moment from 'moment';
import { Text } from 'react-native';

// TODO locale
const DATE_FORMAT_MAPPING = {
  longDateHour: '[Le] D MMMM YYYY [à] HH:mm',
  longDate: '[Le] D MMMM YYYY',
  shortDateHour: '[Le] DD/MM/YYYY [à] H:m',
  shortDate: '[Le] DD/MM/YYYY',
};

/**
 * This component allow you to transform a date to a good readable text component.
 *
 * @param {string|Date} date - Define the date to transform in text.
 * @param {string} format - Define the format of the date.
 */
const DateFromNowText = ({ date, format = '[Le] D MMMM YYYY [à] HH:mm' }) => {
  const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

  if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
    return <Text>{date.toString()}</Text>;
  }

  if (momentDate.isBefore(moment().subtract(7, 'days'))) {
    return <Text>{momentDate.format(DATE_FORMAT_MAPPING[format] || format)}</Text>;
  }
  const str = momentDate.fromNow();
  return <Text>{str.charAt(0).toUpperCase() + str.slice(1)}</Text>;
};

export default DateFromNowText;
