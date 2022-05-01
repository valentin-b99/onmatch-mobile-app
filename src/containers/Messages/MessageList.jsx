import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import MessageCard from 'components/Card/MessageCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { useStrapi } from 'hooks/strapi';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  title: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 33,
    marginBottom: 20,
  },
  searchBar: {
    marginBottom: 20,
  },
});

const MessageList = ({ navigation }) => {
  const { t } = useTranslation('messageListPage');
  const container = useContainerDimensions();
  const { getUser, find } = useStrapi();

  const [search, setSearch] = useState('');
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [messages, setMessages] = useState([]);

  // eslint-disable-next-line no-unused-vars
  const handleDeleteMessage = id => () => {
    // TODO

    alert('coming soon');
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportMessage = id => () => {
    // TODO

    alert('coming soon');
  };


  const getLastMessages = () => {
    const listOfRooms = [];
    const tmpmessages = [];

    find('message-rooms')
      .then(res => {
        res.forEach(room => {
          if (room.users.forEach(user => {
            if (user.id === getUser().id) {
              listOfRooms.push(room);
            }
          }));
        });
        let recipient = '';
        listOfRooms.forEach(room => {
          room.users.forEach(user => {
            if (user.id !== getUser().id) {
              recipient = user.id;
            }
          });
        });
        listOfRooms.forEach(room => {
          const lastmessage = room.messages[room.messages.length - 1];
          const tmp = {
            id: room.id,
            content: lastmessage.content,
            created_at: lastmessage.created_at,
            readed_at: lastmessage.readed_at,
            author: {
              id: lastmessage.user,
            },
            recipient: {
              id: recipient,
              avatar: 'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg', // TODO
              firstName: 'Emilie', // TODO
              lastName: 'Rose', // TODO
            },
          };
          tmpmessages.push(tmp);
        }
        );
        setMessages(tmpmessages);
      });
  };

  const handleOpenMessage = id => () => {
    // TODO
    console.log(id);
    navigation.navigate('MydiscussionPage', { messageRoomId: id });
    //alert('coming soon');
  };


  useEffect(() => {
    getLastMessages();
  }, []);

  return (
    <Layout large avatar={jobSeekerConnected.avatar} backButton scrollable>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t('title')}
        </Text>
        <CustomRoundInput
          placeholder={t('searchPlaceholder')}
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />
        {messages.map(value => (
          <MessageCard
            key={value.id}
            t={t}
            firstName={value.recipient.firstName}
            lastName={value.recipient.lastName}
            avatar={value.recipient.avatar}
            lastMessageContent={value.content}
            lastMessageDate={value.created_at}
            lastMessageSentByYou={value.author.id === getUser().id}
            lastMessageUnread={!value.readed_at}
            onPress={handleOpenMessage(value.id)}
            longPressBottomModalProps={{
              title: t('bottomModalTitle'),
              buttons: [
                {
                  key: 'delete',
                  text: t('bottomModalDeleteButton'),
                  squared: true,
                  onPress: handleDeleteMessage(value.id),
                },
                {
                  key: 'delete-and-report',
                  text: t('bottomModalDeleteAndReportButton'),
                  squared: true,
                  invertColor: true,
                  onPress: handleDeleteAndReportMessage(value.id),
                },
              ],
            }}
          />
        ))}
      </View>
    </Layout>
  );
};

export default MessageList;