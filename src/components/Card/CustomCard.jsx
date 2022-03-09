import React from 'react';
import { StyleSheet } from 'react-native';

import COLORS from 'constants/colors';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 5,
    shadowColor: COLORS.BLACK,
    marginTop: 10,
    marginBottom: 10,
  },
  shadowLight: {
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  shadowMedium: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadowStrong: {
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    elevation: 7,
  },
  padding10_15: {
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 15,
    paddingRight: 15,
  },
  padding15_15: {
    padding: 15,
  },
});

const SHADOW_MAPPING = {
  light: styles.shadowLight,
  medium: styles.shadowMedium,
  strong: styles.shadowStrong,
};

const PADDING_MAPPING = {
  '10-15': styles.padding10_15,
  '15-15': styles.padding15_15,
};

/**
 * This is the card component of the projet.
 *
 * @param {string} shadow - Define the shadow of the card.
 *                          Choices: light (default) / medium / strong
 * @param {string} padding - Define the padding of the card.
 *                           Choices: 10-15 (default) / 15-15
 * @param {object} children - Define the content of the card.
 * @param {Function} onPress - Define the function when the card is pressed.
 * @param {object} style - Define more style on the card if needed.
 */
const CustomCard = ({
  shadow = 'light',
  padding = '10-15',
  children,
  onPress,
  style,
}) => (
  <CustomTouchableOpacity
    onPress={onPress}
    style={[styles.card, SHADOW_MAPPING[shadow], PADDING_MAPPING[padding], style]}
  >
    {children}
  </CustomTouchableOpacity>
);

export default CustomCard;
