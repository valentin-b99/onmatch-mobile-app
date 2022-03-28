import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import MessageCard from 'components/Card/MessageCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

import jobSeekerConnected from 'mockData/jobSeekerConnected';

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

const MessageList = () => {
  const { t } = useTranslation('messageListPage');
  const container = useContainerDimensions();

  const [search, setSearch] = useState('');
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [messages, setMessages] = useState(jobSeekerConnected.lastMessages);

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
            lastMessageSentByYou={value.author.id === jobSeekerConnected.id}
            lastMessageUnread={!value.readed_at}
            onPress={() => alert('coming soon')}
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