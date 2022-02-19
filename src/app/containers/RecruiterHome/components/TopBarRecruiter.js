import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Avatar } from 'react-native-elements/dist/avatar/Avatar';
import GLOBALS from '../../../../../constants';
import { AntDesign } from '@expo/vector-icons';
import navigation from '../../../navigation/navigation';

const TopBarRecruiter = ({ name = 'User', onPress }) => {
  return (
    <View style={styles.topbar}>
      <View style={styles.avatar}>
        <Avatar
          rounded
          size={60}
          source={{
            uri: 'https://cdn-1.jjshouse.com/upimg/r800/36/7c/9d44fa3b55566e40c4cf0d421818367c.jpg',
          }}
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignContent: 'center' }}>
        <Text style={styles.title}>
          Bonjour&nbsp;
          {name}
        </Text>
        <TouchableOpacity>
          <AntDesign name="plussquareo" size={24} color="white" onPress={onPress}/>
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>
        Ces candidats ont aimé vos offres d’emploi
      </Text>
    </View>
  );
};

export default TopBarRecruiter;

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
