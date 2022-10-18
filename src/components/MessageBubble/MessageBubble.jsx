import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import Avatar from 'components/Avatar/CustomAvatar';

const styles = StyleSheet.create({
  messageBubble: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  messageBubbleMe: {
    backgroundColor: COLORS.BLUE_LIGHT,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 18,
    paddingTop: 10,
    paddingRight: 20,
    paddingBottom: 10,
    paddingLeft: 15,
    marginLeft: 'auto',
    maxWidth: '90%',
  },
  messageBubbleOther: {
    backgroundColor: COLORS.GREY,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 18,
    paddingTop: 10,
    paddingRight: 20,
    paddingBottom: 10,
    paddingLeft: 15,
    marginRight: 'auto',
    maxWidth: '90%',
  },
  messageBubbleAvatarMe: {
    bottom: 0,
    right: 0,
    marginTop: 5,
    paddingLeft: 5,
  },
  messageBubbleAvatarOther: {
    bottom: 0,
    left: 0,
    marginTop: 5,
    paddingRight: 5,
  },
  messageBubbleMessageContent: {
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.BLACK,
  },
  messageBubbleMessageContentMe: {
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.WHITE,
  },
  displayNone: {
    display: 'none',
  },
});


const MessageBubble = ({ message, isMe, status, uri }) => (
  <View style={styles.messageBubble}>
    <View style={!isMe ? styles.messageBubbleAvatarOther : styles.displayNone}>
      <Avatar uri={uri} status={status} size="small" />
    </View>
    <View style={isMe ? styles.messageBubbleMe : styles.messageBubbleOther}>
      <Text style={isMe ? styles.messageBubbleMessageContentMe : styles.messageBubbleMessageContent}>
        {message}
      </Text>
    </View>
    <View style={isMe ? styles.messageBubbleAvatarMe : styles.displayNone}>
      <Avatar uri={uri} size="small" />
    </View>
  </View>
);

export default MessageBubble;