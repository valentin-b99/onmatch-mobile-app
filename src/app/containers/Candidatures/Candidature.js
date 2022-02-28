import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, Text, Dimensions, Image, TouchableOpacity } from 'react-native';

import { Avatar } from 'react-native-elements/dist/avatar/Avatar';
import { Entypo } from '@expo/vector-icons';
import COLORS from 'constants/colors';
import BackgroundWave from './components/BackgroundWave';
import PreEntretienCard from '../../components/Cards/PreEntretienCard';

const height = Dimensions.get('window').height;

const Candidature = ({ navigation }) => {
  const [candidature, setCandidature] = useState(null);

  useEffect(() => {
    setCandidature({
      id: 30,
      name: 'UI/UX Designer',
      entreprise: 'Thales',
      uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Thales_Logo.svg/2560px-Thales_Logo.svg.png',
      city: 'Vitrolles',
      cp: '13127',
      hour: '1',
      type: ['CDI', 'Temps plein'],
      competences: ['React', 'Node.js', 'Anglais'],
      description: 'Au sein d’une équipe conviviale de 4 personnes vous serez rattaché vous '
        + 'travaillerez de manière transversale avec le reste de l’équipe.',
      entretien: [{
        id: 0,
        number: 1,
        question: 'Présentez-vous.',
      }, {
        id: 1,
        number: 2,
        question: 'Quelles sont vos qualités.',
      }],
      status: 0,
    });
  }, []);

  return (
    <BackgroundWave>
      <View style={styles.main}>
        {candidature && (
          <View
            style={{
              top: 60,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                onPress={() => navigation.navigate('BottomBarJobSeeker')}
                //   style={returnButton}
                activeOpacity={0.7}>
                <Entypo name="chevron-left" size={32} color={COLORS.WHITE} />
              </TouchableOpacity>

              <View style={styles.avatar}>
                <Avatar
                  rounded
                  size={60}
                  source={{
                    // eslint-disable-next-line max-len
                    uri: 'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg',
                  }}
                />
              </View>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.topTitre}>{candidature.name}</Text>
              <Text style={styles.topSousTitre}>{candidature.entreprise}</Text>
              <Text style={styles.topStatus}>Pré-entretien visionné</Text>
            </View>
          </View>
        )}
        <ScrollView style={{ top: 150, height: height * 0.60 }}>
          {candidature && (
            <View>
              <View style={styles.partie}>
                <Text style={styles.titre}>{candidature.name}</Text>
                <Image
                  style={styles.logo}
                  source={{ uri: candidature.uri }}></Image>
                <Text>{`${candidature.city}, ${candidature.cp}`}</Text>
                <Text style={{ color: COLORS.GREY_MIDDLE }}>
                  Le recruteur a visionné cette offre il y a 
                  {candidature.hour}
                  heure
                </Text>
              </View>
              <View style={styles.partie}>
                <Text style={styles.titre}>Details du poste</Text>
                <Text style={styles.soustitre}>Salaire</Text>
                <Text>00000$</Text>
                <Text style={styles.soustitre}>Type de contrat</Text>
                {candidature.type.map((type, index) => {
                  return <Text key={index}>{type}</Text>;
                })}
              </View>
              <View style={styles.partie}>
                <Text style={styles.titre}>Competences requises</Text>
                {candidature.competences.map((comp, index) => {
                  return <Text key={index}>{comp}</Text>;
                })}
              </View>
              <View style={styles.partie}>
                <Text style={styles.titre}>Description du poste</Text>
                <Text>{candidature.description}</Text>
              </View>
              <View style={styles.partie}>
                <Text style={styles.titre}>Pre-entretien</Text>
                {
                  candidature.entretien.map((value, index) => {
                    return (
                      <PreEntretienCard
                        key={index}
                        id={value.id}
                        number={value.number}
                        question={value.question}
                        onPress={() => null}>
                      </PreEntretienCard>
                    );
                  })
                }
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </BackgroundWave>
  );
};

const styles = StyleSheet.create({
  main: {
    marginLeft: '5%',
    marginRight: '5%',
    // width: width,
    color: COLORS.DARK_GREY,
  },
  topTitre: {
    fontWeight: 'bold',
    fontSize: 30,
    color: COLORS.WHITE,
  },
  topSousTitre: {
    fontSize: 20,
    color: COLORS.WHITE,
  },
  topStatus: {
    fontWeight: 'bold',
    fontSize: 30,
    color: COLORS.ORANGE,
  },
  titre: {
    fontWeight: '500',
    fontSize: 25,
    marginBottom: 5,
  },
  soustitre: {
    fontWeight: '500',
    fontSize: 17,
  },
  logo: {
    width: '50%',
    height: 50,
    resizeMode: 'contain',
  },
  partie: {
    marginBottom: 10,
  },
  avatar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
});

export default Candidature;
