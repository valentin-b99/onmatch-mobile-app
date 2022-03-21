import React from 'react';
import { Image, View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 70,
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
  },
  subtitle: {
    fontSize: 9,
    color: COLORS.GREY_MIDDLE,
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
*/
const SkillCard = ({
  img,
  content,
  title,
  subtitle,
  style,
}) => (
  <View style={[styles.wrapper, style]}>
    {content ? (
      <View style={styles.iconWrapper}>
        <Text style={styles.textContent}>
          {content}
        </Text>
      </View>
    ) : (
      <View style={styles.iconWrapper}>
        <Image source={{ uri: img }} style={styles.icon} />
      </View>
    )}
    <View style={styles.texts}>
      <Text numberOfLines={1} ellipsizeMode="tail" style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  </View>

);

export default SkillCard;
