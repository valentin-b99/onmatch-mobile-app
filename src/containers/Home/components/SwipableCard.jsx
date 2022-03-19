import React, { useCallback } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';
import CustomCard from 'components/Card/CustomCard';

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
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
});

/**
 * This is the card component of the projet.
 *
 * @param {object} children - Define the content of the card.
 * @param {boolean} isFirst - Define if the current card is in first position or not (for swipe)
 * @param {boolean} isThird - Define if the current card is in third position or not (for opacity)
 * @param {Animated.ValueXY} swipe - Define where the card is going to go (left, top or right)
 *                                   Don't touch
 * @param {Animated.Value} tiltSign - Define if someone hold the card by the top or by the bottom
 *                                    Don't touch
 * @param {object} rest - Honnetement je sais plus a quoi ca sert mdr
 *                        Don't touch
 */
const SwipableCard = ({
  children,
  isFirst,
  isThird,
  swipe,
  tiltSign,
  ...rest
}) => {
  const rotate = Animated.multiply(swipe.x, tiltSign).interpolate({
    inputRange: [-100, 0, 100],
    outputRange: ['8deg', '0deg', '-8deg'],
  });

  const animatedFirstCardStyle = {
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

  const thirdCardOpacity = Animated.add(swipe.x, swipe.y).interpolate({
    inputRange: [-120, 0, 120],
    outputRange: [1, 0, 1],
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
    <Animated.View
      style={[
        styles.card,
        isFirst && animatedFirstCardStyle,
        isThird && { opacity: thirdCardOpacity },
      ]}
      {...rest}
    >
      <CustomCard
        shadow="medium"
        padding="15-15"
        style={{ height: '100%', borderRadius: 15 }}
      >
        {isFirst && renderChoice()}
        {children}
      </CustomCard>
    </Animated.View>
  );
};

export default SwipableCard;
