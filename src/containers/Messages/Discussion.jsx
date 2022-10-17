import React, { useEffect, useState, useRef } from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';
import io from 'socket.io-client';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';
import { useStrapi } from 'hooks/strapi';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import MessageBubble from 'components/MessageBubble/MessageBubble';
import Layout from 'components/Layout/Layout';

import Config from '../../../config';


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    overflow: 'hidden',
  },
  leftButton: {
    marginTop: WINDOW.height * 0.01,
  },
  topbar: {
    width: '100%',
    height: WINDOW.height * 0.08,
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    paddingLeft: 10,
    zIndex: 1,
  },
  avatar: {
    marginTop: WINDOW.height * 0.001,
  },
  titleDate: {
    marginTop: WINDOW.height * 0.001,
    flexDirection: 'column',
    marginLeft: 15,
  },
  title: {
    fontStyle: 'normal',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 27,
    color: COLORS.DARK_GREY,
  },
  activeTime: {
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.DARK_GREY,
  },
  bandeau: {
    backgroundColor: COLORS.GREY_LIGHT,
    width: '100%',
    height: WINDOW.height * 0.006,
  },
  content: {
    height: WINDOW.height * 0.8,
    padding: 10,
    overflow: 'hidden',
  },
  BottomBar: {
    flexDirection: 'row',
    marginTop: WINDOW.height * 0.01,
    justifyContent: 'center',
  },
  input: {
    maxWidth: WINDOW.width * 0.7,
    width: '100%',
    height: '100%',
    borderRadius: 13,
    backgroundColor: COLORS.GREY,
    marginLeft: 10,
  },
  inputText: {
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 21,
    paddingLeft: 15,
  },
  sendIcon: {
    marginLeft: 15,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-around',
  },
  messages: {},
});

const socket = io(Config.api.url);

const Discussion = ({ navigation, route: { params: { messageRoomId } } }) => {
  const { t } = useTranslation('discussionPage');
  const { findOne, getUser, getFileUrl } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const [recipient, setRecipient] = useState(null);
  const scrollViewRef = useRef();

  const handleBack = () => navigation.goBack();

  const sendNotificationPush = token => {
    return axios.post(Config.notification.url, {
      to: `ExponentPushToken[${token}]`,
      title: `${currentUser.userInformation.firstName} ${currentUser.userInformation.lastName}`,
      body: text,
      data: {
        type: 'message',
        id: messageRoomId,
      },
    });
  };

  const sendMessage = async () => {
    if (text.length < 1) {
      return;
    }

    await Promise.all(recipient?.userNotificationTokens.map(async userNotificationToken => {
      await sendNotificationPush(userNotificationToken.token);
    }));
    socket.emit('sendMessage', {
      userId: currentUser.id,
      message: text,
      roomId: messageRoomId,
    });
    setText('');
  };

  const getMessageRoom = () => {
    findOne('/messages/rooms', messageRoomId).then(res => {
      setRecipient(res.users.find(u => u.id !== currentUser.id));
      setMessages(res.messages.map(message => ({
        id: message.id,
        msg: message.content,
        userId: message.user.id,
        updatedAt: message.updatedAt,
      })));
      setLoading(false);
    }).catch(() => alert('getMessageRoom error'));
  };

  const handleOnChangeText = txt => {
    setText(txt);
  };


  useEffect(() => {
    getMessageRoom();
    socket.emit('join', {
      roomId: messageRoomId,
    });
    socket.on('newMessage', message => {
      const newMessage = {
        id: message.id,
        msg: message.message,
        userId: message.user,
        updatedAt: message.updatedAt,
      };
      setMessages(messages => [...messages, newMessage]);
    });
  }, []);

  if (loading) {
    return <Layout loading />;
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.WHITE}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <SafeAreaView
            backgroundColor={COLORS.WHITE}
            accessibilityElementsHidden
          >
            <View style={styles.topbar}>
              <CustomTouchableOpacity
                onPress={handleBack}
                style={styles.leftButton}
                activeOpacity={0.7}
              >
                <Entypo name="chevron-thin-left" size={32} color={COLORS.BLACK} />
              </CustomTouchableOpacity>
              <CustomAvatar
                style={styles.avatar}
                size="medium"
                uri={getFileUrl(recipient?.userInformation.avatar, 'avatar')}
              />
              <View style={styles.titleDate}>
                <Text style={styles.title}>
                  {t('common:fullName', recipient?.userInformation)}
                </Text>
                {/* TODO Will do it later */}
                <Text style={styles.activeTime}>{t('activeTwoHoursAgo')}</Text>
              </View>
            </View>
            <View style={styles.bandeau} />
            <View style={styles.content}>
              <ScrollView
                ref={scrollViewRef}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
              >
                {messages.map(message => (
                  <MessageBubble
                    key={message.id}
                    message={message.msg}
                    isMe={message.userId === currentUser.id}
                    status="disconnected" // TODO
                    uri={message.userId === currentUser.id
                      ? getFileUrl(currentUser.userInformation.avatar, 'avatar')
                      : getFileUrl(recipient?.userInformation.avatar, 'avatar')
                    }
                  />
                ))}
              </ScrollView>
            </View>
            <KeyboardAvoidingView
              behavior="position"
              keyboardVerticalOffset={-120} // TODO c'est un fix temporaire...
            >
              <View style={styles.BottomBar}>
                <CustomTouchableOpacity style={{ transform: [{ rotate: '45deg' }] }}>
                  <MaterialCommunityIcons name="paperclip" size={30} color={COLORS.BLUE_LIGHT} />
                </CustomTouchableOpacity>
                <View style={styles.input}>
                  <TextInput
                    style={styles.inputText}
                    placeholder="Aa"
                    placeholderTextColor={COLORS.GREY_08}
                    multiline
                    onChangeText={handleOnChangeText}
                    value={text}
                  />
                </View>
                <View style={styles.sendIcon}>
                  <CustomTouchableOpacity onPress={sendMessage}>
                    <MaterialCommunityIcons name="send" size={30} color={COLORS.BLUE_LIGHT} />
                  </CustomTouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default Discussion;