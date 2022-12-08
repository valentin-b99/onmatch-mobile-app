import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  shape: {
    zIndex: -1,
    position: 'absolute',
    top: WINDOW.height * -0.6,
    left: (WINDOW.width / 2) - (WINDOW.width * 1.9 / 2),
  },
  large: {
    top: WINDOW.height * -0.45,
  },
});

const CenteredOvalGradient = ({ large }) => (
  <Svg
    width={WINDOW.width * 1.9}
    height={WINDOW.height}
    viewBox="0 0 628 665"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={[styles.shape, large && styles.large]}
    preserveAspectRatio="none"
  >
    <Path
      // eslint-disable-next-line max-len
      d="M311.5 664.5C111.001 664.5 -0.000347137 528.5 0 414C0.000347139 299.5 0 0 0 0H627.5V414C633 526.5 512 664.5 311.5 664.5Z"
      fill="url(#paint0_linear_2797_9222)"
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_2797_9222"
        x1={250.5}
        y1={260.5}
        x2={473.499}
        y2={638.5}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor={COLORS.BLUE_DARK} />
        <Stop offset={1} stopColor={COLORS.BLUE} />
      </LinearGradient>
    </Defs>
  </Svg>

);

export default CenteredOvalGradient;