import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, Dimensions, View, ScrollView, ActivityIndicator } from 'react-native';
import Background from './components/Background';
import RoundedTextInput from '../../components/TextInput/RoundedTextInput';

import GLOBALS from '../../../../constants';
import CVCard from '../../components/Cards/CVCard';

const height = Dimensions.get('window').height;

const CVTheque = ({ navigation }) => {
  const [cv, setCv] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  //TODO: remplacer par l'api
  useEffect(() => {
    setIsLoading(true);
    setCv([{
      id: 1,
      name: 'Andrew Jacobi',
      profession: 'Développeur Web',
      // eslint-disable-next-line max-len
      uri: 'https://www.jeancoutu.com/globalassets/revamp/photo/conseils-photo/20160302-01-reseaux-sociaux-profil/photo-profil_301783868.jpg',
      competences: [{
        logo: 'react',
      }, {
        logo: 'nodejs',
      }],
    }, {
      id: 2,
      name: 'Marylin Perrot',
      profession: 'Développeur Back',
      uri: 'https://i.la-croix.com/x/smart/2020/03/03/1201081809/Angeles-Garcia-Poveda_1.jpg',
      competences: [{
        logo: 'php',
      }, {
        logo: 'java',
      }],
    }, {
      id: 3,
      name: 'Antoni Bascarenno',
      profession: 'Architecte Logiciel',
      // eslint-disable-next-line max-len
      uri: 'https://gal.img.pmdstatic.net/scale/https.3A.2F.2Fi.2Epmdstatic.2Enet.2Fgal.2F2022.2F01.2F26.2Fd8c7ca4f-1d18-47ca-a559-c9ec14f707a4.2Ejpeg/autox600/quality/65/depute-europeen-de-26-ans-jordan-bardella-remplace-marine-le-pen-a-la-tete-du-rn-pendant-la-presidentielle.jpg',
      competences: [{
        logo: 'php',
      }, {
        logo: 'linux',
      }, {
        logo: 'java',
      }],
    }, {
      id: 4,
      name: 'Louis Figel',
      profession: 'Monteur vidéo',
      uri: 'https://macouleurdecheveux.fr/wp-content/uploads/2021/10/coupe-de-cheveux-homme-tete-ronde.jpg',
      competences: [{
        logo: 'flag',
      }],
    }, {
      id: 5,
      name: 'Sarah Bejmadi',
      profession: 'Chargée de communication',
      uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUwKU19G5wzNvWZOUpsgD05d0tS9fAMlTL4A&usqp=CAU',
      competences: [{
        logo: 'windows',
      }],
    }]);
    setIsLoading(false);
  }, []);

  const onCardClick = async id => {
    navigation.navigate('OneCV', { id: id });
  };

  return (
    <Background>
      <View style={styles.boxTitle}>
        <Text style={styles.title}>CVTheque</Text>
        <RoundedTextInput placeholder="Rechercher des cv"/>
      </View>
      <ScrollView style={{
        height: height * 0.6,
      }} contentContainerStyle={styles.boxContent}>
        {
          !isLoading ? (
            cv.map((value, index) => {
              return (
                <CVCard
                  key={index}
                  name={value.name}
                  profession={value.profession}
                  uri={value.uri}
                  competences={value.competences}
                  onPress={() => onCardClick(value.id)}
                />
              );
            })
          ) : (
            <ActivityIndicator style={{ top: height * 0.25 }}/>
          )
        }
      </ScrollView>
    </Background>
  );
};

export default CVTheque;

const styles = StyleSheet.create({
  boxTitle: {
    top: height * 0.1,
    height: height * 0.3,
  },
  boxContent: {
    alignItems: 'center',
  },
  title: {
    color: GLOBALS.DEFAULT_COLOR.WHITE,
    fontWeight: 'bold',
    fontSize: 27,
    alignSelf: 'center',
    marginBottom: height * 0.05,
  },
});