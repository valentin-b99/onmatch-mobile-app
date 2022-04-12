import React from 'react';
import { Animated, StyleSheet } from 'react-native';

import CustomCard from 'components/Card/CustomCard';
import SwipableCardChoice from './SwipableCardChoice';

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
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

  const thirdCardOpacity = Animated.add(swipe.x, swipe.y).interpolate({
    inputRange: [-120, 0, 120],
    outputRange: [1, 0, 1],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View
      style={[
        styles.card,
        !isFirst && { zIndex: 0 },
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
        {isFirst && <SwipableCardChoice swipe={swipe} />}
        {children}
      </CustomCard>
    </Animated.View>
  );
};

export default SwipableCard;
