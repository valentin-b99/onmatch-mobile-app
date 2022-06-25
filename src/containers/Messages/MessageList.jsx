import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';
import COLORS from 'constants/colors';
import Layout from 'components/Layout/Layout';
import MessageCard from 'components/Card/MessageCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import { socket } from 'utils/socket';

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
  const { getUser, find, getUrl, findOne } = useStrapi();
  const [search, setSearch] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [blur, setBlur] = useState(false);
  const currentUser = getUser();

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

  const handleOpenMessage = (messageRoomId, recipient) => () => {
    navigation.navigate('MydiscussionPage', { messageRoomId: messageRoomId, recipient: recipient });
  };

  const getMessageRoom = () => {
    try {
      return find('message-rooms');
    } catch (error) {
      console.error(error);
    }
  };

  const getMyRooms = listOfRooms => {
    let Myrooms = [];
    listOfRooms.forEach(room => {
      if (room.users.forEach(user => {
        if (user.id === currentUser.user.id) {
          Myrooms.push(room);
        }
      }));
    });
    return Myrooms;
  };

  const getUsersInformations = async id => {
    try {
      return findOne('user-informations', id);
    } catch (error) {
      console.error(error);
    }
  };

  const getLastMessages = (Myrooms, usersInformations) => {
    let tmpmessages = [];

    Myrooms.forEach((room, i) => {
      const lastmessage = room.messages[room.messages.length - 1];
      const tmp = {
        id: room.id,
        content: lastmessage ? lastmessage.content : '',
        created_at: lastmessage ? lastmessage.created_at : '',
        readed_at: lastmessage ? lastmessage.readed_at : '',
        author: {
          id: lastmessage ? lastmessage.user : '',
        },
        recipient: {
          id: usersInformations[i].user.id,
          avatar: getUrl(usersInformations[i].avatar[0].url),
          firstName: usersInformations[i].first_name,
          lastName: usersInformations[i].last_name,
        },
      };
      tmpmessages.push(tmp);
    });
    return tmpmessages;
  };

  const handleStartCall = (messageRoomId, recipient) => () => {
    navigation.navigate('OutGoingCallPage', { messageRoomId: messageRoomId, recipient: recipient });
  };

  useEffect(async () => {
    setLoading(true);
    let listOfRooms;
    listOfRooms = await getMessageRoom();
    let Myrooms = getMyRooms(listOfRooms);
    let usersInformations = [];
    Myrooms.forEach(async room => {
      room.users.forEach(user => {
        if (user.id !== currentUser.user.id) {
          usersInformations.push(user.id);
        }
      });
    });
    usersInformations = await Promise.all(usersInformations.map(getUsersInformations));
    let tmpmessages = getLastMessages(Myrooms, usersInformations);
    tmpmessages.sort((a, b) => {
      return new Date(b.created_at) - new Date(a.created_at);
    });
    if (search !== '')
      tmpmessages = tmpmessages.filter(x => {
        return x?.recipient?.firstName?.toLowerCase().includes(search?.toLowerCase() ?? '')
          || x?.recipient?.lastName?.toLowerCase().includes(search?.toLowerCase() ?? '');
      });
    setMessages(tmpmessages);
    setLoading(false);
  }, [blur]);

  return (
    <Layout large avatar={getUrl(currentUser?.avatar?.[0]?.url)} backButton scrollable loading={loading}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t('title')}
        </Text>
        <CustomRoundInput
          placeholder={t('searchPlaceholder')}
          value={search}
          onChangeText={setSearch}
          onBlur={() => setBlur(!blur)}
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
            lastMessageSentByYou={value.author.id === currentUser.user.id}
            lastMessageUnread={!value.readed_at}
            onPress={handleOpenMessage(value.id, value.recipient)}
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
            onPressStartCall={handleStartCall(value.id, value.recipient)}
            isJobSeeker={currentUser?.type === 'job_seeker'}
          />
        ))}
      </View>
    </Layout>
  );
};

export default MessageList;