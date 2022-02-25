import React from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';

import GLOBALS from '../../../../constants';

const CandidatureCard = ({
  name = 'undefined',
  uri = '',
  hour = '*',
  status = 0,
  onPress,
}) => {
  const statusList = [
    {
      status: 'Candidature acceptée',
      style: {
        color: 'green',
        fontWeight: 'bold',
      },
    },
    {
      status: 'Pré-entretien visionné',
      style: {
        color: 'orange',
        fontWeight: 'bold',
      },
    },
    {
      status: 'Candidature refusée',
      style: {
        color: 'red',
        fontWeight: 'bold',
      },
    },
  ];

  return (
    <View style={styles.cardBase}>
      <View style={styles.topContainer}>
        <Text style={styles.text}>{name}</Text>
        <View>
          <Text style={statusList[status].style}>
            {statusList[status].status}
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
            {`il y a ${hour} ${
              hour > 1 ? 'heures' : 'heure'
            }`}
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
};

const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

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

export default CandidatureCard;
