import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import DateFromNowText from 'components/Text/DateFromNowText';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from './CustomCard';
import IconButton from '../Button/IconButton';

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
  messageCardUnread: {
    borderWidth: 2,
    borderColor: COLORS.BLUE_LIGHT,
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
 * @param {Function} t - Define the translate method.
 * @param {string} firstName - Define if the name of the contact.
 * @param {string} lastName - Define if the last name of the contact.
 * @param {string} avatar - Define the avatar's uri of the contact.
 * @param {string} avatarStatus - Define the contact status.
 *                                Choices avatar's status: connected / disconected / idle
 * @param {string} lastMessageContent - Define the content text of the last message sent.
 * @param {string|Date} lastMessageDate - Define the date of when the last message was sent.
 * @param {boolean} lastMessageSentByYou - Define if the author of the message is the user connected.
 * @param {boolean} lastMessageUnread - Define if the last message is unread by the user connected.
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
 * @param {Function} onPressStartCall - Define the action of button when it press.
 */
const MessageCard = ({
  t,
  firstName,
  lastName,
  avatar,
  avatarStatus,
  lastMessageContent,
  lastMessageDate,
  lastMessageSentByYou,
  lastMessageUnread,
  onPress,
  status,
  longPressBottomModalProps,
  onPressStartCall,
  isJobSeeker,
}) => (
  <CustomCard
    t={t}
    onPress={onPress}
    longPressBottomModalProps={longPressBottomModalProps}
    style={lastMessageUnread && styles.messageCardUnread}
  >
    {status && (
      <MaterialCommunityIcons
        name={STATUS_MAPPING[status]?.icon}
        size={20}
        color={STATUS_MAPPING[status]?.color}
        style={styles.iconStatus}
      />
    )}
    <View style={styles.topLine}>
      <CustomAvatar uri={avatar} status={avatarStatus}/>
      <View style={styles.details}>
<<<<<<< HEAD
        <Text style={styles.name}>
          {t('common:fullName', { firstName, lastName })}
        </Text>
        {isJobSeeker == false && (
          <Button
            onPress={onPressStartCall}
            title="Call"
            color={COLORS.BLUE_LIGHT}
            accessibilityLabel="Call"
          />
        )}
=======
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Text style={styles.name}>
            {t('common:fullName', { firstName, lastName })}
          </Text>
          {!isJobSeeker && (
            <IconButton
              size="small"
              onPress={onPressStartCall}
              name="camera"
              color={COLORS.BLUE_LIGHT}
            />
          )}

        </View>
>>>>>>> 51978d007147d9f442f9767749298cc37a4ed6c6
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.lastMessage}>
          {t('common:lastMessageResume', {
            personTranslation: lastMessageSentByYou ? 'lastMessageResumeYou' : 'lastMessageResumeName',
            firstName: firstName,
            lastNameFirstLetter: lastName.charAt(0),
            content: lastMessageContent,
          })}
        </Text>
      </View>
    </View>
    <View style={styles.bottomLine}>
      <Text style={styles.smallText}>
        <DateFromNowText t={t} date={lastMessageDate} format="shortDateHour"/>
      </Text>
      <Entypo name="chevron-right" size={18} color={COLORS.DARK_GREY} style={styles.goToIcon}/>
    </View>
  </CustomCard>
);

export default MessageCard;
