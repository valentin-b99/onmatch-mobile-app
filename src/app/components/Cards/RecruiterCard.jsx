import React from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { Avatar, Button, Icon } from 'react-native-elements';
import { TouchableOpacity } from 'react-native-gesture-handler';
import CustomButton from '../Buttons/CustomButton';

import GLOBALS from '../../../../constants.js';

const RecruiterCard = ({ data }) => {
  const profile = {
    id: data.id,
    img: data.img,
    firstname: data.firstname,
    lastname: data.lastname,
    city: data.city,
    location: data.location,
    title: data.title,
    desc: data.desc,
    applied: data.applied,
    competences: [
      {
        name: data.competences.name,
        logo: data.competences.logo,
      },
      {
        name: data.competences.name,
        logo: data.competences.logo,
      },
    ],
  };

  const LogoCompetences = ({ data }) => (
    <View style={{ flexDirection: 'row' }}>
      {data.map((value) => (
        <LogoCompetence data={value} />
      ))}
    </View>
  );
  const LogoCompetence = ({ data }) => {
    return (
      <View style={styles.logo}>
        <Icon name={data.logo} type="fontisto"></Icon>
        <Text style={{ fontSize: 13 }}>{data.name}</Text>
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
                source={require('../../assets/icon.png')}></Avatar>
            </View>
            <View style={styles.header_name}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  marginBottom: 11,
                }}>
                {profile.firstname + ' ' + profile.lastname}
              </Text>
              <Text>{profile.city}</Text>
              <View style={{ flexDirection: 'row' }}>
                <Icon name="location" type="evilicon" size={21}/>
                <Text style={''}>{`~${profile.location} km`}</Text>
                <Icon style={''} />
              </View>
            </View>
          </View>
          <View style={styles.body}>
            <Text style={styles.title}>{profile.title}</Text>
            <Text style={{ fontSize: 11 }}>{profile.desc}</Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: GLOBALS.COLOR.PRIMARY }}>Voir son CV</Text>
            </TouchableOpacity>
            <Text style={''}>A postulé à:</Text>
            <Text style={{ fontWeight: 'bold' }}>{profile.applied}</Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: GLOBALS.COLOR.PRIMARY }}>
                En savoir plus
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.footer}>
            <Text style={''}>{`Les compétences de ${profile.firstname}`}</Text>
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
    height: '60%',
    width: '80%',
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
    // justifyContent: 'space-between',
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
    // justifyContent: 'space-between',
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
  },
});

export default RecruiterCard;
