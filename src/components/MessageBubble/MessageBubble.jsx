import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import COLORS from 'constants/colors';
import Avatar from '../Avatar/CustomAvatar';

const MessageBubble = ({ message, isMe, status, uri }) => {
  return (
    <View style={styles.messageBubble}>
      <View style={[!isMe ? styles.messageBubbleAvatarOther : styles.DisplayNone]}>
        <Avatar uri={uri} status={status} size="small" />
      </View>
      <View style={[isMe ? styles.messageBubbleMe : styles.messageBubbleOther]}>
        <View>
          <Text style={[isMe ? styles.messageBubbleMessageContentMe : styles.messageBubbleMessageContent]}>
            {message}
          </Text>
        </View>
      </View>
      <View style={[isMe ? styles.messageBubbleAvatarMe : styles.DisplayNone]}>
        <Avatar uri={uri} size="small" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  messageBubble: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: 10,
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
  },
  messageBubbleOther: {
    backgroundColor: '#EEEEEE',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 18,
    paddingTop: 10,
    paddingRight: 20,
    paddingBottom: 10,
    paddingLeft: 15,
    marginRight: 'auto',
  },
  messageBubbleAvatarMe: {
    bottom: 0,
    right: 0,
    marginTop: 15,
    paddingLeft: 5,
  },
  messageBubbleAvatarOther: {
    bottom: 0,
    left: 0,
    marginTop: 15,
    paddingRight: 5,
  },
  messageBubbleMessageContent: {
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.DARK,
  },
  messageBubbleMessageContentMe: {
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.WHITE,
  },
  DisplayNone: {
    display: 'none',
  },
});

export default MessageBubble;