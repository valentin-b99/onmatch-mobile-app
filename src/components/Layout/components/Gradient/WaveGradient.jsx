import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  shape: {
    zIndex: -1,
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

const WaveGradient = ({ large }) => (
  <Svg
    width={WINDOW.width}
    height={large ? WINDOW.height / 1.7 : WINDOW.height / 3}
    viewBox={large ? '0 0 380 455' : '0 0 375 241'}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={styles.shape}
    preserveAspectRatio="none"
  >
    <Path
      d={large
        // eslint-disable-next-line max-len
        ? 'M66.4115 441.163C27.9627 439.494 0 429.48 0 429.48V0H380V443.141C380 443.141 354.056 453.013 323.138 454.736C292.221 456.458 264.148 449.508 244.674 441.163C225.2 432.819 210.719 420.023 179.261 418.91C147.803 417.798 104.86 442.832 66.4115 441.163Z'
        // eslint-disable-next-line max-len
        : 'M66.5 218.5C28 217 0 208 0 208v-386h375.5v414.5s-3.5 2-43.5 4-67.5-14.5-87-22-34-19-65.5-20-74.5 21.5-113 20z'
      }
      fill="url(#prefix__paint0_linear)"
    />
    <Defs>
      <LinearGradient
        id="prefix__paint0_linear"
        x1={187.75}
        y1={large ? 0 : -100}
        x2={187.75}
        y2={large ? 465.827 : 240.667}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor={COLORS.BLUE_DARK} />
        <Stop offset={1} stopColor={COLORS.BLUE} />
      </LinearGradient>
    </Defs>
  </Svg>
);

export default WaveGradient;
