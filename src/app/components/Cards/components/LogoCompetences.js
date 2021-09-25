import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from 'react-native-elements';

import GLOBALS from '../../../../../constants.js';

const LogoCompetences = ({ data }) => (
  <View style={{ flexDirection: 'row' }}>
    {data.map(value => (
      <LogoCompetence key={value.name} data={value} />
    ))}
  </View>
);

export const LogoCompetence = ({ data }) => {
  return (
    <View style={styles.logo_outside}>
      <View style={styles.logo}>
        <Icon name={data.logo} type="fontisto"></Icon>
      </View>
      <Text style={{ fontSize: 13, fontWeight: 'bold' }}>{data.name}</Text>
      {data.common && (
        <Text
          style={{
            fontSize: 11,
            color: GLOBALS.DEFAULT_COLOR.GREY_PLACEHORLDER,
            fontWeight: 'bold',
          }}>
          {'(courant)'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  logo: {
    margin: 8,
    height: 41,
    width: 41,
    marginBottom: 0,
    padding: 5,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: GLOBALS.COLOR.PRIMARY_LIGHT,
  },
  logo_outside: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default LogoCompetences;
