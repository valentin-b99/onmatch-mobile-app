import React from 'react';
import { StyleSheet, View } from 'react-native';
import LikeButton from '../../components/Buttons/LikeButton';
import DislikeButton from '../../components/Buttons/DislikeButton';
import RecruiterCard from '../../components/Cards/RecruiterCard';
import SuperLikeButton from '../../components/Buttons/SuperLikeButton';
import Background from './components/Background';
import TopBarRecruiter from './components/TopBarRecruiter';

export function RecruiterHome() {
  const mock_recruiter = {
    name: 'Émilie',
  };

  const mock_data = {
    id: 0,
    // eslint-disable-next-line max-len
    img: 'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg',
    firstname: 'Julien',
    lastname: 'Leclerc',
    city: 'Vitrolles',
    location: '13.6',
    title: 'Développeur web full stack',
    // eslint-disable-next-line max-len
    desc: 'Je suis développeur web et mobile depuis maintenant 8 ans. De ce fait, j’ai pas mal de compétences technqiues dans ce domaines. Consultez mon CV pour en savoir plus !',
    applied: 'Développeur web full stack',
    competences: [
      {
        name: 'React',
        logo: 'react',
        common: true,
      },
      {
        name: 'Node.js',
        logo: 'nodejs',
        common: false,
      },
    ],
  };

  return (
    <Background>
      <View style={styles.main}>
        <TopBarRecruiter name={mock_recruiter.name}></TopBarRecruiter>
        <RecruiterCard data={mock_data}></RecruiterCard>
        <View style={styles.control}>
          <DislikeButton onPress={() => null}></DislikeButton>
          <View style={styles.spacing}>
            <SuperLikeButton onPress={() => null}></SuperLikeButton>
          </View>
          <LikeButton onPress={() => null}></LikeButton>
        </View>
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  main: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  control: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    marginTop: 10,
  },
  spacing: {
    paddingTop: 5,
    marginLeft: 50,
    marginRight: 50,
  },
});
