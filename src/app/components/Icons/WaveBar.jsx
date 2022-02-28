import * as React from 'react';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import COLORS from 'constants/colors';

const WaveBar = props => {
  return (
    <Svg
      width={375}
      height={241}
      viewBox="0 0 375 241"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        // eslint-disable-next-line max-len
        d="M66.5 218.5C28 217 0 208 0 208v-386h375.5v414.5s-3.5 2-43.5 4-67.5-14.5-87-22-34-19-65.5-20-74.5 21.5-113 20z"
        fill="url(#prefix__paint0_linear)"
      />
      <Defs>
        <LinearGradient
          id="prefix__paint0_linear"
          x1={187.75}
          y1={-178}
          x2={187.75}
          y2={240.667}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor={COLORS.BLUE_DARK} />
          {/** // TODO COLORS */}
          <Stop offset={1} stopColor={COLORS.BLUE} />
        </LinearGradient>
      </Defs>
    </Svg>
  );
};

export const WaveBarRecruiter = props => {
  return (
    <Svg
      width={375}
      height={241}
      viewBox="0 0 375 241"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        // eslint-disable-next-line max-len
        d="M66.5 218.5C28 217 0 208 0 208v-386h375.5v414.5s-3.5 2-43.5 4-67.5-14.5-87-22-34-19-65.5-20-74.5 21.5-113 20z"
        fill="url(#prefix__paint0_linear)"
      />
      <Defs>
        <LinearGradient
          id="prefix__paint0_linear"
          x1={187.75}
          y1={-178}
          x2={187.75}
          y2={240.667}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#004E92" />
          {/**// TODO COLORS */}
          <Stop offset={1} stopColor="#17C7FF" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
};

export default WaveBar;
