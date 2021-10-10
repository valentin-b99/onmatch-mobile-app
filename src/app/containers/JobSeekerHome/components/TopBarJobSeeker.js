import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Avatar } from 'react-native-elements/dist/avatar/Avatar';
import GLOBALS from '../../../../../constants';

const TopBarJobSeeker = ({ name = 'User' }) => {
  return (
    <View style={styles.topbar}>
      <View style={styles.avatar}>
        <Avatar
          rounded
          size={60}
          source={{
            // eslint-disable-next-line max-len
            uri: 'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg',
          }}
        />
      </View>

      <Text style={styles.title}>{`Bonjour ${name}`}</Text>
      <Text style={styles.subtitle}>
        Voici les dernières offres d&apos;emploi selon vos préférences
      </Text>
    </View>
  );
};

export default TopBarJobSeeker;

const styles = StyleSheet.create({
  topbar: {
    marginTop: 40,
  },
  avatar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: GLOBALS.DEFAULT_COLOR.WHITE,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: GLOBALS.DEFAULT_COLOR.WHITE,
    marginBottom: 25,
  },
});
