import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, StatusBar, TouchableOpacity, TextInput, Platform, KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Entypo } from '@expo/vector-icons';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import COLORS from 'constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
//import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
//import io from 'socket.io-client';

const styles = StyleSheet.create({
  container: {
    marginTop: StatusBar.currentHeight * 0.01,
    flex: 1,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  leftButton: {
    marginTop: StatusBar.currentHeight * 0.5,
  },
  topbar: {
    width: '100%',
    height: 84,
    backgroundColor: '#FFFFFF',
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
    fontWeight: '500',
    fontSize: 18,
    lineHeight: 27,
    color: '#444444',
  },
  activeTime: {
    fontStyle: 'normal',
    fontWeight: '300',
    fontSize: 14,
    lineHeight: 21,
    color: '#444444',
  },
  bandeau: {
    backgroundColor: '#E5E5E5',
    width: '100%',
    height: StatusBar.currentHeight * 0.05,
  },
  content: {
    height: StatusBar.currentHeight * 11,
  },
  BottomBar: {
    // width: '100%',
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
});

const Mydiscussion = ({ navigation, route: { params: { messageRoomId } } }) => {

  const handleBack = () => navigation.goBack();
  const [firstName, setFirstName] = useState('Julien');
  const [lastName, setLastName] = useState('Leclerc');
  const [activeTime, setActiveTime] = useState('Actif il y a 2 heures');
  const [text, setText] = useState('');

  const sendMessage = () => {
    // this.socket.emit('testRoom', {
    //   userId: 2,
    //   message: text,
    //   roomId: 3,
    // });
    setText('');
  };

  useEffect(() => {
    console.log('messageRoomId', messageRoomId);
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
                uri="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=634&q=80"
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
              <Text>Mydiscussion</Text>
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