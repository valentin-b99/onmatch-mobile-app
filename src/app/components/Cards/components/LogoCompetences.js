import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from 'react-native-elements';

import COLORS from 'constants/colors';


const styles = StyleSheet.create({
  logo: {
    margin: 4,
    height: 34,
    width: 34,
    marginBottom: 0,
    padding: 5,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: COLORS.BLUE_LIGHT,
  },
  logoOutside: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export const LogoCompetence = ({ data }) => (
  <View style={styles.logoOutside}>
    <View style={styles.logo}>
      <Icon name={data.logo} size={18} type="fontisto" />
    </View>
    <Text style={{ fontSize: 13, fontWeight: 'bold' }}>
      {data.name}
    </Text>
    {data.common && (
      <Text
        style={{
          fontSize: 11,
          color: COLORS.GREY_PLACEHORLDER,
          fontWeight: 'bold',
        }}
      >
        (courant)
      </Text>
    )}
  </View>
);

const LogoCompetences = ({ data }) => (
  <View style={{ flexDirection: 'row' }}>
    {data.map(value => (
      <LogoCompetence key={value.name} data={value} />
    ))}
  </View>
);

export default LogoCompetences;
