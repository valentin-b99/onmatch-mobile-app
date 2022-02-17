import { Entypo } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Avatar } from 'react-native-elements/dist/avatar/Avatar';
import GLOBALS from '../../../../../constants';

const TopBarCandidatures = ({ name = 'User' }) => {
  return (
    <View style={styles.topbar}>
      <View style={styles.topContainer}>
        <TouchableOpacity activeOpacity={0.7}>
          <Entypo
            name="chevron-left"
            size={32}
            color={GLOBALS.DEFAULT_COLOR.WHITE}
          />
        </TouchableOpacity>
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
      </View>

      <Text style={styles.title}>Mes candidatures</Text>
      <TextInput
        placeholder="Rechercher une candidature"
        style={styles.textInput}></TextInput>
    </View>
  );
};

export default TopBarCandidatures;

const styles = StyleSheet.create({
  topbar: {
    marginTop: 40,
    width: '100%',
    paddingLeft: '5%',
    paddingRight: '5%',
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    color: GLOBALS.DEFAULT_COLOR.WHITE,
    marginBottom: 10,
    alignSelf: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: GLOBALS.DEFAULT_COLOR.WHITE,
    marginBottom: 25,
  },
  textInput: {
    alignSelf: 'center',
    backgroundColor: '#F2F2F2',
    width: '90%',
    height: 45,
    borderRadius: 50,
    paddingLeft: '5%',
    paddingRight: '5%',
    fontSize: 18,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    marginBottom: 30,
    marginTop: 15,
    // color: "#44444480"
  },
});
