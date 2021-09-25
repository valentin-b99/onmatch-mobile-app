import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Avatar, Icon } from 'react-native-elements';
import CustomButton from '../Buttons/CustomButton';

import GLOBALS from '../../../../constants.js';
import LogoCompetences from './components/LogoCompetences';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const JobSeekerCard = ({ data }) => {
  const profile = {
    id: data.id,
    img: data.img,
    society: data.society,
    city: data.city,
    location: data.location,
    title: data.title,
    desc: data.desc,
    applied: data.applied,
    competences: [
      {
        name: data.competences.name,
        logo: data.competences.logo,
        common: data.competences.common,
      },
      {
        name: data.competences.name,
        logo: data.competences.logo,
        common: data.competences.common,
      },
    ],
  };

  const InfoContrat = ({ type = 'Type de contrat', name = 'CDD' }) => {
    return (
      <View style={{ flexDirection: 'row', marginBottom: 5 }}>
        <Text style={styles.infotext}>{type + ': '}</Text>
        <Text style={styles.infotext_contour}>{name}</Text>
      </View>
    );
  };

  return (
    <View style={styles.card}>
      <View style={{ ...StyleSheet.absoluteFill }}>
        {/* <Image style={styles.image} source={require('../../assets/icon.png')} /> */}
        <View style={styles.overlay}>
          <View style={styles.header}>
            <View style={styles.header_img}>
              <Avatar
                rounded
                title="HD"
                size={90}
                source={{
                  url: profile.img,
                }}></Avatar>
            </View>
            <View style={styles.header_name}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  marginBottom: 11,
                }}>
                {profile.society}
              </Text>
              <Text>{profile.city}</Text>
              <View style={{ flexDirection: 'row' }}>
                <Icon name="location" type="evilicon" size={21} />
                <Text style={''}>{`~${profile.location} km`}</Text>
                <Icon style={''} />
              </View>
            </View>
          </View>
          <View style={styles.body}>
            <Text style={styles.title}>{profile.title}</Text>
            <Text style={{ fontSize: 11, marginBottom: 15 }}>
              {profile.desc}
            </Text>
            <InfoContrat type="Type de contrat" name="CDD" />
            <InfoContrat type="Prise de poste" name="Immédiate" />
            <InfoContrat type="Formation" name="Bac +4" />
            <InfoContrat type="Expérience" name="Développement web: 1 an" />
            <InfoContrat type="Salaire (eu euros)" name="25/35K annuel" />
          </View>
          <View style={styles.footer}>
            <Text style={''}>Compétences requises:</Text>
            <LogoCompetences data={data.competences} />
            <View style={{ alignItems: 'center' }}>
              <CustomButton
                backgroundColor={GLOBALS.COLOR.PRIMARY}
                color="white"
                fontSize={16}
                height={30}
                marginBottom={0}
                text="En savoir plus"
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    height: windowHeight * 0.55,
    width: windowWidth * 0.8,
    backgroundColor: 'white',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
  },
  infotext: {
    fontWeight: 'bold',
    fontSize: 12,
    paddingStart: 5,
    paddingEnd: 5,
    paddingBottom: 2,
    paddingTop: 2,
  },
  infotext_contour: {
    borderWidth: 1,
    fontWeight: 'bold',
    borderColor: GLOBALS.COLOR.PRIMARY_LIGHT,
    borderRadius: 10,
    paddingStart: 10,
    paddingEnd: 10,
    paddingBottom: 0,
    paddingTop: 0,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
  },
  header_name: {
    flexDirection: 'column',
    right: 0,
    justifyContent: 'space-between',
    marginTop: 13,
    marginBottom: 13,
  },
  header_img: {
    flexDirection: 'column',
    marginRight: 16,
  },
  footer: {
    flexDirection: 'column',
  },
  name: {
    color: 'black',
    fontSize: 32,
  },
  title: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 21,
  },
  logo: {
    margin: 8,
    height: 41,
    width: 41,
    marginBottom: 0,
    padding: 5,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: GLOBALS.COLOR.PRIMARY_LIGHT,
  },
  logo_outside: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default JobSeekerCard;
