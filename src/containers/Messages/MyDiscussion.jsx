import React, { useEffect, useState, useRef } from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';
import io from 'socket.io-client';
import { useStrapi } from 'hooks/strapi';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import COLORS from 'constants/colors';
import MessageBubble from 'components/MessageBubble/MessageBubble';
import Config from '../../../config';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    overflow: 'hidden',
  },
  leftButton: {
    marginTop: windowHeight * 0.01,
  },
  topbar: {
    width: '100%',
    height: windowHeight * 0.08,
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    paddingLeft: 10,
    zIndex: 1,
  },
  avatar: {
    marginTop: windowHeight * 0.001,
  },
  titleDate: {
    marginTop: windowHeight * 0.001,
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
    height: windowHeight * 0.006,
  },
  content: {
    height: windowHeight * 0.8,
    padding: 10,
    overflow: 'hidden',
  },
  BottomBar: {
    flexDirection: 'row',
    marginTop: windowHeight * 0.01,
    justifyContent: 'center',
  },
  input: {
    maxWidth: windowWidth * 0.7,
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

const Mydiscussion = ({ navigation, route: { params: { messageRoomId, recipient } } }) => {

  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const { findOne, getUser, getUrl } = useStrapi();
  const { t } = useTranslation();   // TODO : translate
  const scrollViewRef = useRef();
  const currentUser = getUser();
  const firstName = recipient.firstName;
  const lastName = recipient.lastName;
  const activeTime = 'Actif il y a 2 heures'; // TODO

  const handleBack = () => navigation.goBack();

  const getTokenNotificationRecipient = async () => {
    const user = await findOne('users', recipient.id);
    return user;
  };

  const sendNotificationPush = token => {
    axios.post('https://exp.host/--/api/v2/push/send', {
      to: 'ExponentPushToken[' + token + ']',
      title: `${currentUser.first_name} ${currentUser.last_name}`,
      body: 'Nouveau message : ' + text,
      data: {
        type: 'message',
        id: messageRoomId,
      },
    });
  };

  const sendMessage = () => {
    if (text.length < 1) {
      return;
    }

    getTokenNotificationRecipient().then(user => {
      if (user.user_notification_token !== null) {
        console.log(user.user_notification_token.token);
        sendNotificationPush(user.user_notification_token.token);
      }
    });
    socket.emit('sendMessage', {
      userId: currentUser.user.id,
      message: text,
      roomId: messageRoomId,
    });
    setText('');
  };

  const getMessageRoom = () => {
    findOne('message-rooms', messageRoomId).then(res => {
      const newMessages = res.messages.map(message => {
        return {
          id: message.id,
          msg: message.content,
          userId: message.user,
          updated_at: message.updated_at,
        };
      });
      setMessages(newMessages);
    }).catch(err => alert('an error occured'));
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
        updated_at: message.updated_at,
      };
      setMessages(messages => [...messages, newMessage]);
    });
  }, []);

  return (
    <View
      style={styles.container}
    >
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
                uri={recipient.avatar}
              />
              <View style={styles.titleDate}>
                <Text style={styles.title}>
                  {t('common:fullName', { firstName, lastName })}
                </Text>
                <Text style={styles.activeTime}>{activeTime}</Text>
              </View>
            </View>
            <View style={styles.bandeau} />
            <KeyboardAvoidingView
              behavior={'position'}
              style={{ overflow: 'hidden' }}
            >
              <View style={styles.content}>
                <ScrollView
                  ref={scrollViewRef}
                  onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
                >
                  {messages.map(message => (
                    <MessageBubble
                      key={message.id}
                      message={message.msg}
                      isMe={message.userId === currentUser.user.id}
                      status="disconnected" // TODO
                      uri={message.userId === currentUser.user.id ? getUrl(currentUser.avatar[0].url) : recipient.avatar}
                    />
                  ))}
                </ScrollView>
              </View>
              <View style={styles.BottomBar}>
                <TouchableOpacity style={{ transform: [{ rotate: '45deg' }] }}>
                  <MaterialCommunityIcons name="paperclip" size={30} color={COLORS.BLUE_LIGHT} />
                </TouchableOpacity>
                <View style={styles.input}>
                  <TextInput
                    style={styles.inputText}
                    placeholder="Aa"
                    placeholderTextColor="rgba(68, 68, 68, 0.8)"
                    multiline
                    onChangeText={txt => setText(txt)}
                    value={text}
                  />
                </View>
                <View style={styles.sendIcon}>
                  <TouchableOpacity
                    onPress={sendMessage}
                  >
                    <MaterialCommunityIcons name="send" size={30} color={COLORS.BLUE_LIGHT} />
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default Mydiscussion;