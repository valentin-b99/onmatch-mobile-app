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
    left: WINDOW.width * -0.5,
  },
  large: {
    top: WINDOW.height * -0.45,
  },
});

const TiltedOvalGradient = ({ large }) => (
  <Svg
    width={WINDOW.width * 1.9}
    height={WINDOW.height}
    viewBox="0 0 692 668"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={[styles.shape, large && styles.large]}
    preserveAspectRatio="none"
  >
    <Path
      // eslint-disable-next-line max-len
      d="M310.5 667.5C136.1 667.5 68.0005 567 46.0005 508.5C24.0005 450 0.5 0.5 0.5 0.5H688.001C696.667 205.833 691.701 343.8 626.501 477C593.834 540.5 484.9 667.5 310.5 667.5Z"
      fill="url(#paint0_linear_2795_9217)"
    />
    <Defs>
      <LinearGradient
        id="paint0_linear_2795_9217"
        x1={302}
        y1={168}
        x2={432}
        y2={645}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor={COLORS.BLUE_DARK} />
        <Stop offset={1} stopColor={COLORS.BLUE} />
      </LinearGradient>
    </Defs>
  </Svg>
);

export default TiltedOvalGradient;