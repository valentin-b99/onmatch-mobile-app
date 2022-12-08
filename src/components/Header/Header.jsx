import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import TextLogo from 'components/Logo/TextLogo';

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: WINDOW.height * 0.01,
  },
  containerMargin: {
    marginTop: WINDOW.height * 0.03,
  },
  containerMarginLarge: {
    marginTop: WINDOW.height * 0.08,
  },
  textCentered: {
    textAlign: 'center',
  },
  title: {
    color: COLORS.WHITE,
    fontSize: 50,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.WHITE_07,
    fontSize: 30,
    fontWeight: '700',
  },
  helper: {
    color: COLORS.WHITE_07,
    fontSize: 18,
    fontWeight: '700',
  },
});

/**
 * This is our header.
 * If you need to display the OnMatch logo or a title / subtitle / helper at the top of page, use this component.
 * Only for the top of page!
 *
 * @param {string} title - Define the title to display.
 * @param {boolean} logoAsTitle - Define if the title is the OnMatch logo.
 *                                If the logo is displayed, title is not.
 *                                Default: true
 * @param {string} subtitle - Define the subtitle to display.
 * @param {string} helper - Define the helper to display.
 * @param {boolean|string} margin - Define if there is a big margin before of not.
 *                           Default: false
 * @param {boolean} centered - Define if the text inside is centered.
 *                             Default: false
 * @param {object} style - Define more style on the container if needed.
 * @param {object} titleStyle - Define more style on the title text if needed.
 * @param {object} subtitleStyle - Define more style on the subtitle text if needed.
 * @param {object} helperStyle - Define more style on the helper text if needed.
 */
const Header = ({
  title,
  logoAsTitle = true,
  subtitle,
  helper,
  margin = false,
  centered = false,
  style,
  titleStyle,
  subtitleStyle,
  helperStyle,
}) => (
  <View
    style={[
      styles.container, margin === 'large' ? styles.containerMarginLarge : (margin && styles.containerMargin),
      centered && styles.textCentered,
      style,
    ]}
  >
    {logoAsTitle ? (
      <TextLogo width={WINDOW.width < 300 ? WINDOW.width * 0.7 : 300} />
    ) : title && (
      <Text style={[styles.title, titleStyle]}>
        {title}
      </Text>
    )}
    {subtitle && (
      <Text style={[styles.subtitle, subtitleStyle]}>
        {subtitle}
      </Text>
    )}
    {helper && (
      <Text style={[styles.helper, helperStyle]}>
        {helper}
      </Text>
    )}
  </View>
);

export default Header;
