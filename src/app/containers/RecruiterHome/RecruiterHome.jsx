import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LikeButton from '../../components/Buttons/LikeButton';
import DislikeButton from '../../components/Buttons/DislikeButton';
import RecruiterCard from '../../components/Cards/RecruiterCard';
import SuperLikeButton from '../../components/Buttons/SuperLikeButton';

export function RecruiterHome({}) {
  const mock_data = {
    id: 0,
    img: '../../assets/icon.png',
    firstname: 'Julien',
    lastname: 'Leclerc',
    city: 'Vitrolles',
    location: '13.6',
    title: 'Développeur web full stack',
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
    <View style={styles.container}>
      <Text style={{ marginTop: 100 }}>Bonjour Recruiter</Text>
      <RecruiterCard data={mock_data}></RecruiterCard>
      <View style={styles.control}>
        <DislikeButton onPress={() => null}></DislikeButton>
        <View style={styles.spacing}>
          <SuperLikeButton onPress={() => null}></SuperLikeButton>
        </View>
        <LikeButton onPress={() => null}></LikeButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  control: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 30,
  },
  spacing: {
    paddingTop: 5,
    marginLeft: 50,
    marginRight: 50,
  }
});
