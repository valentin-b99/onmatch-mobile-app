import React from 'react';
import { Image, View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 80,
    paddingLeft: 5,
    paddingRight: 5,
  },
  iconWrapper: {
    width: 35,
    height: 35,
    borderWidth: 1,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 35,
    padding: 4,
    overflow: 'hidden',
    backgroundColor: COLORS.TRANSPARENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapperSmall: {
    width: 20,
    height: 20,
    borderRadius: 20,
    padding: 2,
  },
  iconWrapperInvisible: {
    borderColor: COLORS.TRANSPARENT,
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  textContent: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  texts: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.BLACK,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 9,
    color: COLORS.GREY_MIDDLE,
    textAlign: 'center',
  },
});

/**
 * SkillCard component.
 *
 * @param {string} img - Define the image of the skill.
 * @param {string} content - Define the text inside (replace img)
 * @param {string} title - Define the title of the skill.
 * @param {string} subtitle - Define the subtitle of the skill.
 * @param {string} style - Define more style if needed.
 * @param {string} size - Define the size of the card.
 *                        Choices: normal (default) / small
*/
const SkillCard = ({
  img,
  content,
  title,
  subtitle,
  style,
  size = 'normal',
}) => (
  <View style={[styles.wrapper, style]}>
    <View style={[
      styles.iconWrapper,
      size === 'small' && styles.iconWrapperSmall,
      !img && !content && styles.iconWrapperInvisible,
    ]}>
      {content ? (
        <Text style={styles.textContent}>
          {content}
        </Text>
      ) : (
        <Image source={{ uri: img }} style={styles.icon} />
      )}
    </View>
    {(title || subtitle) && (
      <View style={styles.texts}>
        <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>{title}</Text>
        {subtitle && (
          <Text numberOfLines={2} ellipsizeMode="tail" style={styles.subtitle}>{subtitle}</Text>
        )}
      </View>
    )}
  </View>

);

export default SkillCard;
