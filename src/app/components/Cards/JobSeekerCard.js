import React, { useCallback } from 'react';
import { Animated, View, Text, StyleSheet, Dimensions } from 'react-native';
import { Avatar, Icon } from 'react-native-elements';

import COLORS from 'constants/colors';
import CustomButton from '../Buttons/CustomButton';
import LogoCompetences from './components/LogoCompetences';


const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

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
  infoText: {
    fontWeight: 'bold',
    fontSize: 12,
    paddingStart: 5,
    paddingEnd: 5,
    paddingBottom: 2,
    paddingTop: 2,
  },
  infoTextContour: {
    borderWidth: 1,
    fontWeight: 'bold',
    borderColor: COLORS.BLUE_LIGHT,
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
  headerName: {
    flexDirection: 'column',
    right: 0,
    justifyContent: 'space-between',
    marginTop: 13,
    marginBottom: 13,
  },
  headerImg: {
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
  logoOutside: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 8,
  },
  choiceBox: {
    position: 'absolute',
    borderWidth: 8,
    borderRadius: 15,
    zIndex: 1,
    top: 50,
    left: 50,
    padding: 2,
    paddingLeft: 10,
    paddingRight: 10,
  },
  choiceText: {
    fontSize: 50,
    fontWeight: 'bold',
  },
  choiceBoxLike: {
    borderColor: COLORS.GREEN,
    transform: [{ rotateZ: '-25deg' }],
  },
  choiceTextLike: {
    color: COLORS.GREEN,
  },
  choiceBoxDislike: {
    borderColor: COLORS.RED,
    transform: [{ rotateZ: '25deg' }],
  },
  choiceTextDislike: {
    color: COLORS.RED,
  },
  choiceBoxSuperlike: {
    borderColor: COLORS.BLUE_LIGHT,
    transform: [{ rotateZ: '300deg' }],
  },
  choiceTextSuperlike: {
    color: COLORS.BLUE_LIGHT,
  },
  societyName: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 11,
  },
  profileDescription: {
    fontSize: 11,
    marginBottom: 15,
  },
});

const InfoContrat = ({ type = 'Type de contrat', name = 'CDD' }) => (
  <Animated.View style={{ flexDirection: 'row', marginBottom: 5 }}>
    <Text style={styles.infoText}>{type + ': '}</Text>
    <Text style={styles.infoTextContour}>{name}</Text>
  </Animated.View>
);

const JobSeekerCard = ({ profile, isFirst, swipe, tiltSign, ...rest }) => {
  const rotate = Animated.multiply(swipe.x, tiltSign).interpolate({
    inputRange: [-100, 0, 100],
    outputRange: ['8deg', '0deg', '-8deg'],
  });

  const animatedCardStyle = {
    transform: [...swipe.getTranslateTransform(), { rotate }],
  };

  const likeOpacity = swipe.x.interpolate({
    inputRange: [80, 120],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const dislikeOpacity = swipe.x.interpolate({
    inputRange: [-120, -80],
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
        <Animated.View style={[styles.choiceBox, styles.choiceBoxLike, { opacity: likeOpacity }]}>
          <Text style={[styles.choiceTextLike, styles.choiceText]}>
            LIKE
          </Text>
        </Animated.View>
        <Animated.View style={[styles.choiceBox, styles.choiceBoxDislike, { opacity: dislikeOpacity }]}>
          <Text style={[styles.choiceText, styles.choiceTextDislike]}>
            NOPE
          </Text>
        </Animated.View>
        <Animated.View style={[styles.choiceBox, styles.choiceBoxSuperlike, { opacity: superlikeOpacity }]}>
          <Text style={[styles.choiceText, styles.choiceTextSuperlike]}>
            SUPER LIKE
          </Text>
        </Animated.View>
      </>
    );
  }, [likeOpacity, dislikeOpacity, superlikeOpacity]);

  return (
    <Animated.View style={[styles.card, isFirst && animatedCardStyle]} {...rest}>
      <Animated.View style={StyleSheet.absoluteFill}>
        {isFirst && renderChoice()}
        <Animated.View style={styles.overlay}>
          <Animated.View style={styles.header}>
            <Animated.View style={styles.headerImg}>
              <Avatar
                rounded
                title={profile.society}
                size={90}
                source={{ url: profile.img }}
              />
            </Animated.View>
            <Animated.View style={styles.headerName}>
              <Text style={styles.societyName}>
                {profile.society}
              </Text>
              <Text>{profile.city}</Text>
              <View style={{ flexDirection: 'row' }}>
                <Icon name="location" type="evilicon" size={21} />
                <Text>{`~${profile.location} km`}</Text>
              </View>
            </Animated.View>
          </Animated.View>
          <Animated.View style={styles.body}>
            <Text style={styles.title}>{profile.title}</Text>
            <Text style={styles.profileDescription}>
              {profile.desc}
            </Text>
            <InfoContrat type="Type de contrat" name="CDD" />
            <InfoContrat type="Prise de poste" name="Immédiate" />
            <InfoContrat type="Formation" name="Bac +4" />
            <InfoContrat type="Expérience" name="Développement web: 1 an" />
            <InfoContrat type="Salaire (eu euros)" name="25/35K annuel" />
          </Animated.View>
          <Animated.View style={styles.footer}>
            <Text>Compétences requises:</Text>
            <LogoCompetences data={profile.competences} />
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

export default JobSeekerCard;
