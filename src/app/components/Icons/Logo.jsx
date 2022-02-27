import * as React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

const Logo = props => {
  return (
    <Svg
      width={269}
      height={184}
      viewBox="0 0 269 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        // eslint-disable-next-line max-len
        d="M0 134.5v43c8.8 11.2 19.333 4.667 23.5 0V144c3.2-6.8 5.667-2.833 6.5 0v33.5h66.5v-69c8.8-.8 31-24 37-37.5-2-4-9.333-25.5-10.5-34.5-7 20-11.5 34.5-39.5 52.5C33.5 88 7 101.5 0 134.5z"
        fill="#fff"
        fillOpacity={0.7}
      />
      <Circle cx={61.5} cy={51} r={30} fill="#fff" fillOpacity={0.7} />
      <Path
        // eslint-disable-next-line max-len
        d="M269 134.5v43c-8.8 11.2-19.333 4.667-23.5 0V144c-3.2-6.8-5.667-2.833-6.5 0v33.5h-66.5v-69c-8.8-.8-33-24-39-37.5-4-7-10.1-24.9-10.5-34.5-.4-9.6 16-17.5 23 0 7 20 11.5 34.5 39.5 52.5 50-1 76.5 12.5 83.5 45.5z"
        fill="#fff"
      />
      <Circle r={30} transform="matrix(-1 0 0 1 210.5 51)" fill="#fff" />
      <Rect
        x={100.334}
        y={16}
        width={16.149}
        height={4}
        rx={2}
        transform="rotate(27.29 100.334 16)"
        fill="#17C7FF"
      />
      <Rect
        width={16.149}
        height={4}
        rx={2}
        transform="scale(-1 1) rotate(27.29 -117.381 -339.785)"
        fill="#17C7FF"
      />
      <Rect
        width={16.149}
        height={4}
        rx={2}
        transform="scale(-1 1) rotate(67.449 -72.847 -109.127)"
        fill="#17C7FF"
      />
      <Rect
        x={123.194}
        width={16.149}
        height={4}
        rx={2}
        transform="rotate(67.45 123.194 0)"
        fill="#17C7FF"
      />
    </Svg>
  );
};

export default Logo;