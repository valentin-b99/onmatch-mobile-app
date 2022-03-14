import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import DateFromNowText from 'components/DateText/DateFromNowText';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from './CustomCard';

const styles = StyleSheet.create({
  iconStatus: {
    position: 'absolute',
    top: 10,
    right: 15,
  },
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
  lastMessage: {
    fontSize: 12,
    color: COLORS.BLACK,
  },
  smallText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
  },
  bottomLine: {
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

const STATUS_MAPPING = {
  noPlanned: {
    icon: 'video-off',
    color: COLORS.RED,
  },
  planned: {
    icon: 'video',
    color: COLORS.ORANGE,
  },
  done: {
    icon: 'video-check',
    color: COLORS.GREEN,
  },
};

/**
 * This is the card of message used in the messages list for job seeker & recruiter
 *
 * @param {string} fullName - Define if the name of the contact.
 * @param {string} avatar - Define the avatar's uri of the contact.
 * @param {string} avatarStatus - Define the contact status.
 *                                Choices avatar's status: connected / disconected / idle
 * @param {string} lastMessageContent - Define the content text of the last message sent.
 * @param {string|Date} lastMessageDate - Define the date of when the last message was sent.
 * @param {Function} onPress - Define the action of the card when it press.
 * @param {string} status - Define the status of the application of the job seeker.
 *                          Choices: noPlanned / planned / done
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
const MessageCard = ({
  fullName,
  avatar,
  avatarStatus,
  lastMessageContent,
  lastMessageDate,
  onPress,
  status,
  longPressBottomModalProps,
}) => (
  <CustomCard onPress={onPress} longPressBottomModalProps={longPressBottomModalProps}>
    {status && (
      <MaterialCommunityIcons
        name={STATUS_MAPPING[status]?.icon}
        size={20}
        color={STATUS_MAPPING[status]?.color}
        style={styles.iconStatus}
      />
    )}
    <View style={styles.topLine}>
      <CustomAvatar uri={avatar} status={avatarStatus} />
      <View style={styles.details}>
        <Text style={styles.name}>
          {fullName}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.lastMessage}>
          {lastMessageContent}
        </Text>
      </View>
    </View>
    <View style={styles.bottomLine}>
      <Text style={styles.smallText}>
        <DateFromNowText date={lastMessageDate} format="shortDateHour" />
      </Text>
      <Entypo name="chevron-right" size={18} color={COLORS.DARK_GREY} style={styles.goToIcon} />
    </View>
  </CustomCard>
);

export default MessageCard;
