import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RecruiterCard from '../../components/Cards/RecruiterCard';



export function RecruiterHome({}) {
  const mock_data = {
    id: 0,
    img: '../../assets/icon.png',
    firstname: "Julien",
    lastname: "Leclerc",
    city: "Vitrolles",
    location: "13.6",
    title: "Développeur web full stack",
    desc: "Je suis développeur web et mobile depuis maintenant 8 ans. De ce fait, j’ai pas mal de compétences technqiues dans ce domaines. Consultez mon CV pour en savoir plus !",
    applied: "Développeur web full stack",
    competences: [
        {
            name: "React",
            logo: 'react',
        },
        {
            name: "Node.js",
            logo: "nodejs",
        }
    ]
  }

  return (
    <View style={styles.container}>
      <Text>Bonjour Recruiter</Text>
        <RecruiterCard data={mock_data}></RecruiterCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
