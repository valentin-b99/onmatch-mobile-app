import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

import GLOBALS from '../../../../constants';

const width = Dimensions.get('window').width;

function PreEntretienCard({ id, number, question, onPress = () => null }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.insideCard}>
          <View style={{ flexDirection: 'column' }}>
            <Text style={styles.textTitle}>{`Question ${number}`}</Text>
            <Text style={styles.textSubTitle}>{question}</Text>
          </View>
          <AntDesign style={{ alignSelf: 'center' }} name="caretright" size={35}
                     color={GLOBALS.COLOR.PRIMARY_LIGHT}/>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: GLOBALS.DEFAULT_COLOR.WHITE,
    display: 'flex',
    padding: 15,
    marginBottom: 5,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  insideCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textTitle: {
    fontWeight: 'bold',
    fontSize: 25,
    marginBottom: 10,
  },
  textSubTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    left: width * 0.1,
  }
});

export default PreEntretienCard;