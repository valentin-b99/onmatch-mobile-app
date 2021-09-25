import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import DislikeButton from '../../components/Buttons/DislikeButton';
import LikeButton from '../../components/Buttons/LikeButton';
import SuperLikeButton from '../../components/Buttons/SuperLikeButton';
import JobSeekerCard from '../../components/Cards/JobSeekerCard';
import Background from './components/Background';
import TopBarJobSeeker from './components/TopBarJobSeeker';

export function JobSeekerHome() {
  const mock_jobseeker = {
    name: 'Julien',
  };

  const mock_data = {
    id: 0,
    // eslint-disable-next-line max-len
    img: 'https://www.mecagine.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    society: 'Avisto',
    city: 'Aix-en-provence',
    location: '13.6',
    title: 'Développeur web full stack',
    // eslint-disable-next-line max-len
    desc: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.',
    info_contrat: [
      'CDD',
      'Immédiate',
      'Bac +4',
      'Développement web: 1 an',
      '25/30K annuel',
    ],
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

  const old_mock_data = {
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
        <TopBarJobSeeker name={mock_jobseeker.name}></TopBarJobSeeker>
        <JobSeekerCard data={mock_data}></JobSeekerCard>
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
