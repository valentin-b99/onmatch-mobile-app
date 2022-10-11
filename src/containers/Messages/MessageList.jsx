import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';
import COLORS from 'constants/colors';
import Layout from 'components/Layout/Layout';
import MessageCard from 'components/Card/MessageCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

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

//@TODO Change API call to just take room of user
const MessageList = ({ navigation }) => {
  const { t } = useTranslation('messageListPage');
  const container = useContainerDimensions();
  const { getUser, find, getFileUrl, updateUser } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(async () => {
    setLoading(true);
    const messageRooms = await find('/messages/rooms'); // TODO add search
    await updateUser({ messageRooms });
    setLoading(false);
  }, []);

  // eslint-disable-next-line no-unused-vars
  const handleDeleteMessage = messageRoomId => () => {
    // TODO

    alert('coming soon');
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportMessage = messageRoomId => () => {
    // TODO

    alert('coming soon');
  };

  const handleOpenMessage = (messageRoomId, recipient) => () => {
    navigation.navigate('DiscussionPage', { messageRoomId: messageRoomId, recipient: recipient });
  };
  // [ messarooms: [messages: [] ] ]
  return (
    <Layout
      large
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      onPressAvatar={() => navigation.navigate('ProfilePage')}
      backButton
      scrollable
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
              avatar={recipient.userInformation.avatar}
              lastMessageContent={lastMessage.content}
              lastMessageDate={lastMessage.createdAt}
              lastMessageSentByYou={lastMessage && lastMessageReceiver.id === currentUser.id}
              // lastMessageUnread={!lastMessage.readedAt} TODO
              onPress={handleOpenMessage(messageRoom.id, recipient)}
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
    </Layout>
  );
};

export default MessageList;