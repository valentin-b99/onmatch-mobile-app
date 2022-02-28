import React, { useCallback } from 'react';
import { Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { Avatar, Icon } from 'react-native-elements';
import { TouchableOpacity } from 'react-native-gesture-handler';
import COLORS from 'constants/colors';
import CustomButton from '../Buttons/CustomButton';

import LogoCompetences from './components/LogoCompetences';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const RecruiterCard = ({ data, isFirst, swipe, tiltSign, ...rest }) => {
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
        common: data.competences.common,
      },
      {
        name: data.competences.name,
        logo: data.competences.logo,
        common: data.competences.common,
      },
    ],
  };

  const rotate = Animated.multiply(swipe.x, tiltSign).interpolate({
    inputRange: [-100, 0, 100],
    outputRange: ['8deg', '0deg', '-8deg'],
  });

  const animatedCardStyle = {
    transform: [...swipe.getTranslateTransform(), { rotate }],
  };

  const likeOpacity = swipe.x.interpolate({
    inputRange: [35, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const dislikeOpacity = swipe.x.interpolate({
    inputRange: [-100, -35],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const superlikeOpacity = swipe.y.interpolate({
    inputRange: [-200, -100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const renderChoice = useCallback(() => {
    return (
      <>
        <Animated.View
          style={[styles.choice_box_like, { opacity: likeOpacity }]}>
          <Text style={styles.choice_text_like}>LIKE</Text>
        </Animated.View>
        <Animated.View
          style={[styles.choice_box_dislike, { opacity: dislikeOpacity }]}>
          <Text style={styles.choice_text_dislike}>NOPE</Text>
        </Animated.View>
        <Animated.View
          style={[styles.choice_box_superlike, { opacity: superlikeOpacity }]}>
          <Text style={styles.choice_text_superlike}>SUPER LIKE</Text>
        </Animated.View>
      </>
    );
  }, []);

  return (
    <Animated.View
      style={[styles.card, isFirst && animatedCardStyle]}
      {...rest}>
      <Animated.View style={{ ...StyleSheet.absoluteFill }}>
        {isFirst && renderChoice()}
        {/* <Image style={styles.image} source={require('../../assets/icon.png')} /> */}
        <Animated.View style={styles.overlay}>
          <Animated.View style={styles.header}>
            <Animated.View style={styles.header_img}>
              <Avatar
                rounded
                title="HD"
                size={90}
                source={{
                  url: profile.img,
                }}
              />
            </Animated.View>
            <Animated.View style={styles.header_name}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 18,
                  marginBottom: 11,
                }}>
                {profile.firstname + ' ' + profile.lastname}
              </Text>
              <Text>{profile.city}</Text>
              <Animated.View style={{ flexDirection: 'row' }}>
                <Icon name="location" type="evilicon" size={21} />
                <Text>{`~${profile.location} km`}</Text>
              </Animated.View>
            </Animated.View>
          </Animated.View>
          <Animated.View style={styles.body}>
            <Text style={styles.title}>{profile.title}</Text>
            <Text style={{ fontSize: 11 }}>{profile.desc}</Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: COLORS.BLUE }}>Voir son CV</Text>
            </TouchableOpacity>
            <Text>A postulé à:</Text>
            <Text style={{ fontWeight: 'bold' }}>{profile.applied}</Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: COLORS.BLUE }}>
                En savoir plus
              </Text>
            </TouchableOpacity>
          </Animated.View>
          <Animated.View style={styles.footer}>
            <Text>{`Les compétences de ${profile.firstname}`}</Text>
            <LogoCompetences data={data.competences} />
            <Animated.View style={{ alignItems: 'center' }}>
              <CustomButton
                fontSize={16}
                height={30}
                marginBottom={0}
                text="En savoir plus"
              />
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    height: windowHeight * 0.55,
    width: windowWidth * 0.8,
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    shadowColor: COLORS.BLACK,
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
    color: COLORS.BLACK,
    fontSize: 32,
  },
  title: {
    color: COLORS.BLACK,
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
    borderColor: COLORS.BLUE_LIGHT,
  },
  logo_outside: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
  choice_box_like: {
    position: 'absolute',
    borderWidth: 8,
    borderColor: COLORS.GREEN,
    borderRadius: 15,
    zIndex: 1,
    transform: [{ rotateZ: '-25deg' }],
    top: 50,
    left: 50,
    padding: 2,
    paddingLeft: 10,
    paddingRight: 10,
  },
  choice_text_like: {
    fontSize: 50,
    color: COLORS.GREEN,
    fontWeight: 'bold',
  },
  choice_box_dislike: {
    position: 'absolute',
    borderWidth: 8,
    borderColor: COLORS.RED,
    borderRadius: 15,
    zIndex: 1,
    transform: [{ rotateZ: '25deg' }],
    top: 50,
    right: 50,
    padding: 2,
    paddingLeft: 10,
    paddingRight: 10,
  },
  choice_text_dislike: {
    fontSize: 50,
    color: COLORS.RED,
    fontWeight: 'bold',
  },
  choice_box_superlike: {
    position: 'absolute',
    borderWidth: 8,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 15,
    zIndex: 1,
    transform: [{ rotateZ: '300deg' }],
    top: 150,
    padding: 2,
    paddingLeft: 10,
    paddingRight: 10,
  },
  choice_text_superlike: {
    fontSize: 50,
    color: COLORS.BLUE_LIGHT,
    fontWeight: 'bold',
  },
});

export default RecruiterCard;
