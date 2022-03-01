import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import CandidatureCard from '../../components/Cards/CandidatureCard';
import Background from './components/Background';
import TopBarCandidatures from './components/TopBarCandidatures';

const Candidatures = ({ navigation }) => {
  const [candidatures, setCandidatures] = useState(null);

  useEffect(() => {
    setCandidatures([
      {
        id: 30,
        name: 'UI/UX Designer',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Thales_Logo.svg/2560px-Thales_Logo.svg.png',
        hour: '1',
        status: 'accepted',
      },
      {
        id: 31,
        name: 'Front-end developpeur',
        uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Thales_Logo.svg/2560px-Thales_Logo.svg.png',
        hour: '12',
        status: 'refused',
      },
    ]);
  }, []);

  const onNavigationPress = async () => {
    navigation.navigate('Candidature');
  };

  return (
    <Background>
      <View style={styles.main}>
        <TopBarCandidatures OnPress={() => navigation.navigate('BottomBarJobSeeker')}></TopBarCandidatures>
        <ScrollView>
          {candidatures
            && candidatures.map((data, index) => {
              return (
                <CandidatureCard
                  key={index}
                  name={data.name}
                  hour={data.hour}
                  uri={data.uri}
                  status={data.status}
                  onPress={onNavigationPress}
                />
              );
            })}
        </ScrollView>
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Candidatures;
