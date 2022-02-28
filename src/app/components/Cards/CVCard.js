import React from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import { Avatar } from 'react-native-elements';
import { Ionicons } from '@expo/vector-icons';
import COLORS from 'constants/colors';
import LogoCompetences from './components/LogoCompetences';

const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

const CVCard = ({ name, profession, uri, competences, onPress = () => null }) => {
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
          <Ionicons name="eye-sharp" size={34} color={COLORS.DARK_GREY} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardBase: {
    display: 'flex',
    height: height / 8,
    width: width / 1.1,
    backgroundColor: COLORS.WHITE,
    borderRadius: 8,
    shadowColor: COLORS.BLACK,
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
    color: COLORS.DARK_GREY,
    fontWeight: 'bold',
    fontSize: 17,
  },
  textPro: {
    color: COLORS.DARK_GREY,
    fontWeight: '100',
    fontSize: 17,
  },
});

export default CVCard;