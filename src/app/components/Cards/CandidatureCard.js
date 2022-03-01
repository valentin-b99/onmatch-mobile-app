import React from 'react';
import { StyleSheet, View, Dimensions, Text, Image, TouchableOpacity } from 'react-native';

import COLORS from 'constants/colors';


const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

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
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    fontWeight: 'bold',
  },
  logo: {
    width: '50%',
    height: 50,
    resizeMode: 'contain',
  },
});

const STATUS_LIST = {
  accepted: {
    status: 'Candidature acceptée',
    color: COLORS.GREEN,
  },
  viewed: {
    status: 'Pré-entretien visionné',
    color: COLORS.ORANGE,
  },
  refused: {
    status: 'Candidature refusée',
    color: COLORS.RED,
  },
};

const CandidatureCard = ({
  name = 'undefined',
  uri = '',
  hour = '*',
  status = 'accepted',
  onPress,
}) => (
  <View style={styles.cardBase}>
    <View style={styles.topContainer}>
      <Text style={styles.text}>{name}</Text>
      <View>
        <Text style={{ ...styles.text, color: STATUS_LIST[status].color }}>
          {STATUS_LIST[status].status}
        </Text>
      </View>
    </View>
    <View>
      <Image
        style={styles.logo}
        source={{
          uri: uri,
        }}></Image>
    </View>
    <View style={styles.bottomContainer}>
      <View>
        <Text style={styles.text}>
          {`il y a ${hour} ${hour > 1 ? 'heures' : 'heure'}`}
        </Text>
      </View>
      <View>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.text}>Consulter l&apos;offre &gt;</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

export default CandidatureCard;
