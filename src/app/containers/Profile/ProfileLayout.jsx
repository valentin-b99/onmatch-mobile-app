import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Dimensions, Text, View } from 'react-native';
import { Avatar } from 'react-native-elements/dist/avatar/Avatar';
import { Badge } from 'react-native-elements/dist/badge/Badge';
import COLORS from 'constants/colors';
import Background from './containers/Background';

const ProfileLayout = ({ isRecruiter = false, children }) => {
  const windowHeight = Dimensions.get('window').height;

  // eslint-disable-next-line no-unused-vars
  const [user, setUser] = useState({
    givenName: 'Julien',
    familyName: 'Leclerc',
    age: 24,
    occupation: 'developpeur web',
    image:
      // eslint-disable-next-line max-len
      'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg',
  });

  const styles = StyleSheet.create({
    welcomeText: {
      fontSize: 28,
      color: COLORS.WHITE,
      fontWeight: 'bold',
      marginBottom: windowHeight * 0.02,
    },
    badgeStyle: {
      backgroundColor: 'white',
      height: 30,
      width: 30,
      borderRadius: 100,
    },
    nameText: {
      fontSize: 21,
      color: COLORS.WHITE,
      fontWeight: 'bold',
      marginBottom: windowHeight * 0.003,
      marginTop: windowHeight * 0.01,
    },
    occupationContainer: {
      fontSize: 21,
      color: COLORS.WHITE,
      fontWeight: 'bold',
      flexDirection: 'row',
    },
    occupationText: {
      fontSize: 18,
      color: COLORS.WHITE,
      flexDirection: 'row',
    },
    buttonBarContainer: {
      flexDirection: 'row',
      marginTop: windowHeight * 0.05,
    },
  });

  return (
    <View>
      <Background isRecruiter={isRecruiter}>
        <View style={{ flexDirection: 'column' }}>
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
            }}>
            <Text style={styles.welcomeText}>Bienvenue sur ton profil !</Text>
            <View>
              <Avatar
                size={100}
                rounded
                source={{
                  uri: user.image && user.image,
                }}></Avatar>
              <Badge
                status="success"
                value={
                  <MaterialCommunityIcons
                    name="pencil"
                    color={COLORS.BLUE}
                    size={20}
                  />
                }
                badgeStyle={styles.badgeStyle}
                containerStyle={{ position: 'absolute', top: 5, right: -5 }}
                onPress={() => null}
              />
            </View>
            <Text style={styles.nameText}>
              {`${user.givenName} ${user.familyName}`}
            </Text>
            <View style={styles.occupationContainer}>
              <Text style={styles.occupationText}>{`${user.age} ans`}</Text>
              <Text style={styles.occupationText}>
                {`, ${user.occupation}`}
              </Text>
            </View>
          </View>
          {children}
        </View>
      </Background>
    </View>
  );
};

export default ProfileLayout;
