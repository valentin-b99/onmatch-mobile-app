import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Entypo, Feather } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import DateFromNowText from 'components/Text/DateFromNowText';
import CustomCard from './CustomCard';

const styles = StyleSheet.create({
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smallText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
  },
  statusWaiting: {
    color: COLORS.ORANGE,
  },
  statusInterviewViewed: {
    color: COLORS.BLUE,
  },
  statusAccepted: {
    color: COLORS.GREEN,
  },
  statusRefused: {
    color: COLORS.RED,
  },
  statusLiked: {
    color: COLORS.BLUE,
  },
  logo: {
    maxHeight: 50,
    maxWidth: '50%',
    height: 50,
    width: undefined,
    aspectRatio: 1,
    resizeMode: 'contain',
    justifyContent: 'flex-start',
  },
  bottomLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goTo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goToIcon: {
    marginRight: -5,
    marginBottom: -1,
  },
});

export const STATUS_MAPPING = {
  waiting: styles.statusWaiting,
  pre_interview_viewed: styles.statusInterviewViewed,
  accepted: styles.statusAccepted,
  refused: styles.statusRefused,
  liked: styles.statusLiked,
};

/**
 * This is the card of offers used in the offers list for job seeker & recruiter
 *
 * @param {Function} t - Define the translate method.
 * @param {boolean} isRecruiter - Define if the style mode of the card is for the recruiter or not.
 *                                Default: false
 * @param {string} title - Define the title of the offer.
 * @param {string} logo - Define the uri of the logo image of the company.
 * @param {string|Date} date - Define the date of when the job seeker applied for it or when the recruiter created it.
 * @param {Function} onPress - Define the action of the card when it press.
 * @param {string} status - Define the status of the application of the job seeker.
 *                          Used only if prop "isRecruiter" is false.
 *                          Choices: waiting, interviewViewed, accepted, refused
 * @param {object} longPressBottomModalProps - Define if long time press display a bottom modal and
 *                                             define also the props of the modal. (Same as Custom Card props)
 *                                             Data structure: {
 *                                              title: "Title of the modal",
 *                                              buttons: [
 *                                                ... // normal custon bottom modal button data
 *                                                onPress: this method get one param: "handleClose" to close the modal
 *                                              ]
 *                                             }
 */
const OfferCard = ({ t, isRecruiter = false, title, logo, date, onPress, status, longPressBottomModalProps }) => (
  <CustomCard t={t} onPress={onPress} longPressBottomModalProps={longPressBottomModalProps}>
    <View style={styles.topLine}>
      <Text style={styles.smallText}>
        {title}
      </Text>
      {isRecruiter
        ? <Feather name="edit" size={20} color={COLORS.DARK_GREY} />
        : (
          <Text style={[styles.smallText, STATUS_MAPPING[status]]}>
            {t(`common:applicationStatus.${status}`)}
          </Text>
        )}
    </View>
    <Image source={{ uri: logo }} style={styles.logo} />
    <View style={styles.bottomLine}>
      <Text style={styles.smallText}>
        <DateFromNowText t={t} date={date} format="shortDateHour" />
      </Text>
      <View style={styles.goTo}>
        <Text style={styles.smallText}>
          {isRecruiter
            ? t('common:viewOffer')
            : t('common:consultOffer')
          }
        </Text>
        <Entypo name="chevron-right" size={18} color={COLORS.DARK_GREY} style={styles.goToIcon} />
      </View>
    </View>
  </CustomCard>
);

export default OfferCard;
