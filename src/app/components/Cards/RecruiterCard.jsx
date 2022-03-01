import React, { useCallback } from 'react';
import { Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { Avatar, Icon } from 'react-native-elements';
import { TouchableOpacity } from 'react-native-gesture-handler';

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
  profileName: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 11,
  },
});

const RecruiterCard = ({ profile, isFirst, swipe, tiltSign, ...rest }) => {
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
              <Text style={styles.profileName}>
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
            <Text style={styles.title}>
              {profile.title}
            </Text>
            <Text style={{ fontSize: 11 }}>
              {profile.desc}
            </Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: COLORS.BLUE }}>
                Voir son CV
              </Text>
            </TouchableOpacity>
            <Text>A postulé à:</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {profile.applied}
            </Text>
            <TouchableOpacity style={{ marginBottom: 21, marginTop: 5 }}>
              <Text style={{ color: COLORS.BLUE }}>
                En savoir plus
              </Text>
            </TouchableOpacity>
          </Animated.View>
          <Animated.View style={styles.footer}>
            <Text>{`Les compétences de ${profile.firstname}`}</Text>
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

export default RecruiterCard;
