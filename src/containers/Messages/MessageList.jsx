import React, { useEffect, useState, useCallback } from 'react';
import { Text, View, StyleSheet, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import COLORS from 'constants/colors';

import { socket } from 'utils/socket';

import NoMessageFound from 'components/Svg/NoMessageFound';
import Layout from 'components/Layout/Layout';
import MessageCard from 'components/Card/MessageCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';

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
  const { getUser, find, getFileUrl, updateUser, delete: del } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);


  useEffect(async () => {
    const messageRooms = await find('/messages/rooms', { search });
    await updateUser({ messageRooms });
    setLoading(false);
  }, [search]);

  const handleSocketUpdateUserStatus = newUserConnectionInfo => {
    const messageRooms = currentUser.messageRooms.map(messageRoom => {
      const userToUpdate = messageRoom.users.find(u => u.id === newUserConnectionInfo.userId);

      if (userToUpdate) {
        return {
          ...messageRoom,
          users: [
            ...messageRoom.users.filter(u => u.id !== userToUpdate.id),
            {
              ...userToUpdate,
              userConnectionStatus: newUserConnectionInfo.userConnectionStatus,
            },
          ],
        };
      }

      return messageRoom;
    });

    updateUser({ messageRooms });
  };

  useEffect(() => {
    socket.on('user:status:updated', handleSocketUpdateUserStatus);

    return () => socket.off('user:status:updated', handleSocketUpdateUserStatus);
  }, []);

  // eslint-disable-next-line no-unused-vars
  const handleDeleteMessage = messageRoomId => async () => {
    setRefreshing(true);
    await del(`/messages/rooms/${messageRoomId}`);
    const messageRooms = await find('/messages/rooms', { search });
    await updateUser({ messageRooms });
    setRefreshing(false);
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportMessage = messageRoomId => async () => {
    setRefreshing(true);
    await del(`/messages/rooms/${messageRoomId}`);
    const messageRooms = await find('/messages/rooms', { search });
    await updateUser({ messageRooms });
    setRefreshing(false);
  };

  const handleOpenMessage = messageRoomId => () => navigation.navigate('DiscussionPage', { messageRoomId });

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    const messageRooms = await find('/messages/rooms', { search });
    await updateUser({ messageRooms });
    setRefreshing(false);
  }, [search]);

  const handleStartCall = (messageRoomId, recipient) => () => {
    navigation.navigate('OutGoingCallPage', { messageRoomId: messageRoomId, recipient: recipient });
  };

  return (
    <Layout
      large
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      onPressAvatar={() => navigation.navigate('ProfilePage')}
      backButton
      loading={loading}
    >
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
        <CustomScrollView refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }>

          {currentUser.messageRooms?.length === 0 ? (
            <View style={{ position: 'relative', top: '17%', display: 'flex', alignItems: 'center' }}>
              <NoMessageFound />
              <Text style={{ textAlign: 'center', marginTop: '10%', fontSize: 20 }}>{t('noMessageAvailable')}</Text>
            </View>
          ) : (
            <View>
              {currentUser.messageRooms?.map(messageRoom => {
                const lastMessage = messageRoom.messages.length
                  && messageRoom.messages[messageRoom.messages.length - 1];

                const lastMessageReceiver = lastMessage.user;
                const recipient = messageRoom.users.find(u => u.id !== currentUser.id);

                return (
                  <MessageCard
                    key={messageRoom.id}
                    t={t}
                    firstName={recipient.userInformation.firstName}
                    lastName={recipient.userInformation.lastName}
                    avatar={getFileUrl(recipient.userInformation.avatar, 'avatar')}
                    avatarStatus={recipient.userConnectionStatus.status}
                    lastMessageContent={lastMessage.content}
                    lastMessageDate={lastMessage.createdAt  || messageRoom.createdAt}
                    lastMessageSentByYou={lastMessage && lastMessageReceiver.id === currentUser.id}
                    lastMessageUnread={!lastMessage.messageReads.length && lastMessageReceiver.id !== currentUser.id}
                    onPress={handleOpenMessage(messageRoom.id)}
                    onPressStartCall={handleStartCall(messageRoom.id, recipient)}
                    isJobSeeker={currentUser?.type === 'job_seeker'}
                    longPressBottomModalProps={{
                      title: t('bottomModalTitle'),
                      buttons: [
                        {
                          key: 'delete',
                          text: t('bottomModalDeleteButton'),
                          squared: true,
                          onPress: handleDeleteMessage(messageRoom.id),
                        },
                        {
                          key: 'delete-and-report',
                          text: t('bottomModalDeleteAndReportButton'),
                          squared: true,
                          invertColor: true,
                          onPress: handleDeleteAndReportMessage(messageRoom.id),
                        },
                      ],
                    }}
                  />
                );
              })}
            </View>
          )}
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default MessageList;