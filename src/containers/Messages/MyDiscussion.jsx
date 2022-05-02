import React, { useEffect, useState, useRef } from 'react';
import { Text,
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo } from '@expo/vector-icons';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import COLORS from 'constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import io from 'socket.io-client';
import { useStrapi } from 'hooks/strapi';
import MessageBubble from 'components/MessageBubble/MessageBubble';
import Config from '../../../config';

const styles = StyleSheet.create({
  container: {
    marginTop: StatusBar.currentHeight * 0.01,
    flex: 1,
    backgroundColor: COLORS.WHITE,
    overflow: 'hidden',
  },
  leftButton: {
    marginTop: StatusBar.currentHeight * 0.5,
  },
  topbar: {
    width: '100%',
    height: 84,
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    paddingLeft: 10,
  },
  avatar: {
    marginTop: StatusBar.currentHeight * 0.3,
  },
  titleDate: {
    marginTop: StatusBar.currentHeight * 0.4,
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
    backgroundColor: '#E5E5E5',
    width: '100%',
    height: StatusBar.currentHeight * 0.05,
  },
  content: {
    height: StatusBar.currentHeight * 11,
    padding: 10,
  },
  BottomBar: {
    flexDirection: 'row',
    marginTop: StatusBar.currentHeight * 0.9,
    marginLeft: 13,
  },
  input: {
    maxWidth: 264,
    maxHeight: 40,
    width: '100%',
    height: '100%',
    borderRadius: 13,
    backgroundColor: '#EEEEEE',
    marginLeft: 10,
  },
  inputText: {
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 21,
  },
  sendIcon: {
    marginLeft: 15,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-around',
  },
  messages: {
  },
});

const socket = io(Config.api.url);

const Mydiscussion = ({ navigation, route: { params: { messageRoomId, userId } } }) => {

  const handleBack = () => navigation.goBack();
  const [firstName, setFirstName] = useState('Julien'); // TODO
  const [lastName, setLastName] = useState('Leclerc'); // TODP
  const [activeTime, setActiveTime] = useState('Actif il y a 2 heures'); // TODO
  const [text, setText] = useState('');
  const [messages, setMessages] = React.useState([]);
  const { findOne } = useStrapi();
  const [lock, setLock] = useState(false);
  const scrollViewRef = useRef();

  const sendMessage = () => {
    socket.emit('sendMessage', {
      userId: userId,
      message: text,
      roomId: messageRoomId,
    });
    setText('');
  };

  const getMessageRoom = () => {
    findOne('message-rooms', messageRoomId).then(res => {
      const newMessages = res.messages.map(message => {
        console.log('messages', message);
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
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <SafeAreaView>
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
                uri="https://i.imgur.com/fttbGKi.png" // TODO
              />
              <View style={styles.titleDate}>
                <Text style={styles.title}>
                  {firstName}
                  {' '}
                  {lastName}
                </Text>
                <Text style={styles.activeTime}>{activeTime}</Text>
              </View>
            </View>
            <View style={styles.bandeau} />
            <View style={styles.content}>
              <ScrollView
                ref={scrollViewRef}
                onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
              >
                {messages.map(message => (
                  <MessageBubble
                    key={message.id}
                    message={message.msg}
                    isMe={message.userId === userId}
                    status="connected" // TODO
                    uri="https://i.imgur.com/fttbGKi.png" // TODO
                  />
                ))}
              </ScrollView>
            </View>
            <View style={styles.BottomBar}>
              <TouchableOpacity style={{ transform: [{ rotate: '45deg' }] }}>
                <MaterialCommunityIcons name="paperclip" size={30} color="#17C7FF" />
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
                  <MaterialCommunityIcons name="send" size={30} color="#17C7FF" />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Mydiscussion;