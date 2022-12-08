import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import { FontAwesome5, AntDesign } from '@expo/vector-icons';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  choiceBox: {
    position: 'absolute',
    zIndex: 1,
  },
  choiceBoxLike: {
    top: 50,
    left: 30,
    borderColor: COLORS.GREEN,
  },
  choiceBoxDislike: {
    top: 50,
    right: 30,
    borderColor: COLORS.RED,
  },
  choiceBoxSuperlike: {
    bottom: 100,
    left: '50%',
    borderColor: COLORS.BLUE_LIGHT,
    transform: [{ translateX: -65 }],
  },
});

const SwipableCardChoice = ({ swipe }) => {
  const likeOpacity = swipe.x.interpolate({
    inputRange: [80, 120],
    outputRange: [0, 0.7],
    extrapolate: 'clamp',
  });

  const dislikeOpacity = swipe.x.interpolate({
    inputRange: [-120, -80],
    outputRange: [0.7, 0],
    extrapolate: 'clamp',
  });

  const superlikeOpacity = swipe.y.interpolate({
    inputRange: [-300, -200],
    outputRange: [0.7, 0],
    extrapolate: 'clamp',
  });

  return (
    <>
      <Animated.View style={[styles.choiceBox, styles.choiceBoxLike, { opacity: likeOpacity }]}>
        <FontAwesome5 name="check-circle" size={150} color={COLORS.GREEN} />
      </Animated.View>
      <Animated.View style={[styles.choiceBox, styles.choiceBoxDislike, { opacity: dislikeOpacity }]}>
        <FontAwesome5 name="times-circle" size={150} color={COLORS.RED} />
      </Animated.View>
      <Animated.View style={[styles.choiceBox, styles.choiceBoxSuperlike, { opacity: superlikeOpacity }]}>
        <AntDesign name="star" size={150} color={COLORS.BLUE_LIGHT} />
      </Animated.View>
    </>
  );
};

export default SwipableCardChoice;
