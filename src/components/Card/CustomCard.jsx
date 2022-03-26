import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import CustomBottomModal from 'components/Modal/CustomBottomModal';

const styles = StyleSheet.create({
  cardWrapper: {
    marginTop: 10,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 5,
    shadowColor: COLORS.BLACK,
  },
  cardIcon: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    position: 'absolute',
    width: 63,
    height: '100%',
    right: 0,
    paddingTop: 0,
    paddingBottom: 0,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    zIndex: -1,
    backgroundColor: COLORS.GREY_LIGHT,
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

const ANIMATION_DURATION = 500;

/**
 * This is the card component of the projet.
 *
 * @param {string} shadow - Define the shadow of the card.
 *                          Choices: light (default) / medium / strong
 * @param {string} padding - Define the padding of the card.
 *                           Choices: 10-15 (default) / 15-15
 * @param {object} children - Define the content of the card.
 * @param {Function} onPress - Define the function when the card is pressed.
 * @param {Function} onLongPress - Define the function when the card is pressed long.
 * @param {object} style - Define more style on the card if needed.
 * @param {Function} t - Define the translate method. Required if there is a longPressBottomModalProps.
 * @param {object} longPressBottomModalProps - Define if long time press display a bottom modal and
 *                                             define also the props of the modal.
 *                                             Data structure: {
 *                                              title: "Title of the modal",
 *                                              buttons: [
 *                                                ... // normal custon bottom modal button data
 *                                                onPress: this method get one param: "handleClose" to close the modal
 *                                              ]
 *                                             }
 * @param {string} longPressBottomModalIcon - Define the icon display when the modal is open.
 *                                            Icon from FontAwesome lib.
 *                                            Default: "gear"
 */
const CustomCard = ({
  shadow = 'light',
  padding = '10-15',
  children,
  onPress,
  onLongPress,
  style,
  t,
  longPressBottomModalProps,
  longPressBottomModalIcon = 'gear',
}) => {
  const [bottomModalIsVisible, setBottomModalIsVisible] = useState(false);

  const opacityAnim = useRef(new Animated.Value(0)).current;
  const leftAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (bottomModalIsVisible) {
      Animated.timing(
        opacityAnim,
        {
          toValue: 1,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
      Animated.timing(
        leftAnim,
        {
          toValue: -60,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
    } else {
      Animated.timing(
        opacityAnim,
        {
          toValue: 0,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
      Animated.timing(
        leftAnim,
        {
          toValue: 0,
          duration: ANIMATION_DURATION,
          useNativeDriver: false,
        }
      ).start();
    }
  }, [bottomModalIsVisible]);

  const handleOnLongPress = () => {
    if (longPressBottomModalProps) {
      setBottomModalIsVisible(true);
    }

    if (onLongPress) onLongPress();
  };

  const handleClose = () => setBottomModalIsVisible(false);

  return (
    <View style={styles.cardWrapper}>
      <Animated.View style={{ left: leftAnim }}>
        <CustomTouchableOpacity
          onPress={onPress}
          onLongPress={handleOnLongPress}
          style={[styles.card, SHADOW_MAPPING[shadow], PADDING_MAPPING[padding], style]}
        >
          {children}
        </CustomTouchableOpacity>
      </Animated.View>
      {longPressBottomModalProps && (
        <>
          <Animated.View
            opacity={opacityAnim}
            style={[styles.card, SHADOW_MAPPING[shadow], PADDING_MAPPING[padding], styles.cardIcon]}
          >
            <FontAwesome name={longPressBottomModalIcon} size={30} color={COLORS.DARK_GREY} />
          </Animated.View>
          <CustomBottomModal
            t={t}
            title={longPressBottomModalProps.title}
            buttons={longPressBottomModalProps.buttons.map(b => ({
              ...b,
              onPress: () => b.onPress(handleClose),
            }))}
            onCancelPress={handleClose}
            isVisible={bottomModalIsVisible}
          />
        </>
      )}
    </View>
  );
};

export default CustomCard;
