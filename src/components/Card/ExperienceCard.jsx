import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from './CustomCard';

const styles = StyleSheet.create({
  topLine: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  details: {
    marginLeft: 14,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 3,
  },
  titleAndDetails: {
    fontSize: 12,
    color: COLORS.BLACK,
  },
});

/**
 * This is the card of details experiences for job seeker
 *
 * @param {Function} t - Define the translate method.
 * @param {string} company - Define if the name of the enterprise.
 * @param {string} avatar - Define the avatar'sof the enterprise.
 * @param {string} title - Define the content text of the experience.
 * @param {string} city - Define the date of when the last message was sent.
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
 */
const ExperienceCard = ({
  t,
  company,
  avatar,
  title,
  city,
  onPress,
  education = false,
  longPressBottomModalProps,
}) => (
  <CustomCard t={t} onPress={onPress} longPressBottomModalProps={longPressBottomModalProps}>
    <View style={styles.topLine}>
      {!education && < CustomAvatar uri={avatar} />}
      <View style={styles.details}>
        <Text style={styles.name}>
          {company}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleAndDetails}>
          {title}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleAndDetails}>
          {city}
        </Text>
      </View>
    </View>
  </CustomCard>
);

export default ExperienceCard;
