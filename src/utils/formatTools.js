import moment from 'moment';

export const numberWithSpaces = x => x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const SI_SYMBOL = ['', 'k', 'M', 'G', 'T', 'P', 'E'];
export const abbreviateNumber = number => {
  // what tier? (determines SI symbol)
  // eslint-disable-next-line no-bitwise
  const tier = Math.log10(number) / 3 | 0;

  // if zero, we don't need a suffix
  if(tier === 0) return number;

  // get suffix and determine scale
  const suffix = SI_SYMBOL[tier];
  // eslint-disable-next-line no-restricted-properties
  const scale = Math.pow(10, tier * 3);

  // scale the number
  const scaled = number / scale;

  // format number and add suffix
  return scaled.toFixed(1) + suffix;
};

export const momentFormatText = (t, date, format) => {
  const momentDate = moment.isMoment(date) && date.isValid() ? date : moment(date);

  if (!moment.isMoment(momentDate) || !momentDate.isValid()) {
    return date;
  }

  if (momentDate.isBefore(moment().subtract(7, 'days'))) {
    return momentDate.format(t(format));
  }
  return momentDate.fromNow();
};