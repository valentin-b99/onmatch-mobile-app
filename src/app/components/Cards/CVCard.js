import React from 'react';
import { View, StyleSheet, Dimensions, Text, Image, TouchableOpacity } from 'react-native';
import GLOBALS from '../../../../constants';
import LogoCompetences from './components/LogoCompetences';
import { Avatar } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';

const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

function CVCard({ name, profession, uri, competences, onPress = () => null }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.cardBase}>
        <View style={{
          justifyContent: 'center',
        }}>
          <Avatar
            rounded
            size={60}
            containerStyle={{ marginRight: 15 }}
            source={{
              uri: uri,
            }}>
          </Avatar>
        </View>
        <View style={{ marginVertical: 0 }}>
          <Text style={styles.textName}>{name}</Text>
          <Text>{profession}</Text>
          <LogoCompetences data={competences}>
          </LogoCompetences>
        </View>
        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <Ionicons name="eye-sharp" size={34} color="#444444"/>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardBase: {
    display: 'flex',
    height: height / 8,
    width: width / 1.1,
    backgroundColor: GLOBALS.DEFAULT_COLOR.WHITE,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    margin: 5,
    padding: 13,
    flexDirection: 'row',
  },
  logo: {
    width: '50%',
    height: 50,
    resizeMode: 'contain',
  },
  textName: {
    color: '#444444',
    fontWeight: 'bold',
    fontSize: 17,
  },
  textPro: {
    color: '#444444',
    fontWeight: '100',
    fontSize: 17,
  },
});

export default CVCard;