import React, { useEffect, useState, useRef } from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';
import { useStrapi } from 'hooks/strapi';
import { socket } from 'utils/socket';
import { momentFormatText } from 'utils/formatTools';
import Constants from 'expo-constants';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import MessageBubble from 'components/MessageBubble/MessageBubble';
import Layout from 'components/Layout/Layout';
import CustomRoundInput, { MAX_HEIGHT } from 'components/Input/CustomRoundInput';


const styles = StyleSheet.create({
  topbar: {
    width: '100%',
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    zIndex: 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.GREY_LIGHT,
  },
  backButton: {
    padding: 10,
    marginRight: 10,
  },
  userInfoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleWrapper: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginLeft: 10,
  },
  title: {
    fontStyle: 'normal',
    fontWeight: 'bold',
    fontSize: 18,
    color: COLORS.DARK_GREY,
  },
  activeTime: {
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: 14,
    color: COLORS.DARK_GREY,
  },
  content: {
    overflow: 'hidden',
  },
  bottomBarWrapper: {
    backgroundColor: COLORS.WHITE,
    borderTopWidth: 1,
    borderTopColor: COLORS.GREY_LIGHT,
    padding: 10,
    position: 'absolute',
    bottom: 0,
    zIndex: 1,
    width: '100%',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  inputText: {
    maxWidth: WINDOW.width * 0.75,
    width: '100%',
  },
  attachementButton: {
    padding: 5,
  },
  sendButton: {
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 5,
  },
});

const Discussion = ({ navigation, route: { params: { messageRoomId } } }) => {
  const { t } = useTranslation('discussionPage');
  const { findOne, getUser, getFileUrl } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const [recipient, setRecipient] = useState(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [topbarHeight, setTopBarHeight] = useState(null);
  const [bottombarHeight, setBottomBarHeight] = useState(null);
  const [contentHeight, setContentHeight] = useState(null);
  const scrollViewRef = useRef();

  const handleBack = () => navigation.goBack();

  const handleOpenProfile = () => navigation.navigate('CvPage', { userId: recipient.id });

  const sendNotificationPush = token => {
    return axios.post(Constants.manifest.extra.expoNotificationPushUrl, {
      to: `ExponentPushToken[${token}]`,
      title: `${currentUser.userInformation.firstName} ${currentUser.userInformation.lastName}`,
      body: text,
      data: {
        type: 'message',
        id: messageRoomId,
      },
    })
      .catch(() => {});
  };

  const sendMessage = async () => {
    if (text.length < 1) {
      return;
    }

    await Promise.all(recipient?.userNotificationTokens.map(async userNotificationToken => {
      await sendNotificationPush(userNotificationToken.token);
    }));
    socket.emit('messages:send', {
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

  const handleOnLayout = setter => e => setter(e.nativeEvent.layout.height);

  const handleSocketUpdateMessages = message => {
    const newMessage = {
      id: message.id,
      msg: message.message,
      userId: message.user,
      updatedAt: message.updatedAt,
    };
    setMessages(messages => [...messages, newMessage]);
  };

  const handleSocketUpdateUserStatus = newUserConnectionInfo => {
    if (newUserConnectionInfo.userId === recipient.id) {
      setRecipient(recipient => ({
        ...recipient,
        userConnectionStatus: newUserConnectionInfo.userConnectionStatus,
      }));
    }
  };

  useEffect(() => {
    getMessageRoom();
    socket.emit('messages:join', {
      roomId: messageRoomId,
    });
    socket.on('messages:new', handleSocketUpdateMessages);

    return () => socket.off('messages:new', handleSocketUpdateMessages);
  }, []);

  useEffect(() => {
    socket.on('user:status:updated', handleSocketUpdateUserStatus);

    return () => socket.off('user:status:updated', handleSocketUpdateUserStatus);
  }, [recipient]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', e => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    setContentHeight(
      WINDOW.height
      - StatusBar.currentHeight
      - topbarHeight
      - bottombarHeight
      - keyboardHeight
    );
  }, [WINDOW.height, StatusBar.currentHeight, keyboardHeight, topbarHeight, bottombarHeight]);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [contentHeight]);

  if (loading) {
    return <Layout loading />;
  }

  return (
    <View>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.WHITE}
      />
      <SafeAreaView
        backgroundColor={COLORS.GREY_EXTRA_LIGHT}
        accessibilityElementsHidden
        style={{ height: '100%' }}
      >
        <View style={styles.topbar} onLayout={handleOnLayout(setTopBarHeight)}>
          <CustomTouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Entypo name="chevron-thin-left" size={32} color={COLORS.BLACK} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={handleOpenProfile} style={styles.userInfoWrapper}>
            <CustomAvatar
              size="medium"
              uri={getFileUrl(recipient?.userInformation.avatar, 'avatar')}
              status={recipient?.userConnectionStatus.status}
            />
            <View style={styles.titleWrapper}>
              <Text style={styles.title}>
                {t('common:fullName', recipient?.userInformation)}
              </Text>
              {/* TODO Will do it later */}
              <Text style={styles.activeTime}>
                {recipient?.userConnectionStatus.status === 'connected'
                  ? t('active')
                  : t('activeSince', {
                    date: momentFormatText(
                      t,
                      recipient?.userConnectionStatus.lastConnectedAt,
                      'common:dateFormat.shortDate'
                    ).toLowerCase(),
                  })
                }
              </Text>
            </View>
          </CustomTouchableOpacity>
        </View>
        <View style={[styles.content, contentHeight && { height: contentHeight }]}>
          <ScrollView
            ref={scrollViewRef}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            style={{ padding: 10 }}
          >
            {messages.map(message => (
              <MessageBubble
                key={message.id}
                message={message.msg}
                isMe={message.userId === currentUser.id}
                uri={message.userId === currentUser.id
                  ? getFileUrl(currentUser.userInformation.avatar, 'avatar')
                  : getFileUrl(recipient?.userInformation.avatar, 'avatar')
                }
              />
            ))}
          </ScrollView>
        </View>
        <View style={styles.bottomBarWrapper} onLayout={handleOnLayout(setBottomBarHeight)}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null}>
            <View style={styles.bottomBar}>
              <CustomTouchableOpacity style={[styles.attachementButton, { transform: [{ rotate: '45deg' }] }]}>
                <MaterialCommunityIcons name="paperclip" size={30} color={COLORS.BLUE_LIGHT} />
              </CustomTouchableOpacity>
              <CustomRoundInput
                placeholder="Aa"
                value={text}
                onChangeText={setText}
                style={styles.inputText}
                multiline
                number
                onContentSizeChange={e =>
                  setBottomBarHeight(Math.min(MAX_HEIGHT + 20, e.nativeEvent.contentSize.height + 20))
                }
              />
              <CustomTouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                <MaterialCommunityIcons name="send" size={30} color={COLORS.BLUE_LIGHT} />
              </CustomTouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Discussion;