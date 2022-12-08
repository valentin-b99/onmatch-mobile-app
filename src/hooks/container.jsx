import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import WINDOW from 'constants/window';

import { getNavbarDisplay } from 'redux/navbar/selector';

import {
  CONTAINER_MARGIN_BOTTOM,
  TOP_ELEMENTS_HEIGHT,
  TOP_ELEMENTS_MARGIN_TOP,
  TOP_ELEMENTS_MARGIN_BOTTOM,
} from 'components/Layout/Layout';
import { NAVBAR_HEIGHT } from 'components/Layout/components/Navbar';


/**
 * This our container dimensions hook.
 * Call this one on the top of your page to get your container with, height, etc.
 *
 * @returns {object} This object return some dimension about our container (the space content after added
 *                   padding, top elements, etc.).
 *                   Structure: {
 *                    width: Width of the container after padding left and right.
 *                    heightFull: Full height of the container. There is only the status bar removed.
 *                    heightWithTopElements: Heigth of the container after added top elements
 *                      (back button / close button / avatar).
 *                    heigth: Height of the container calculated automatically.
 *                      You will use mostly this one because this is the most powerfull!
 *                      This value return is adapted to the height of the mobile phone.
 *                      If the mobile phone height is enough, we will return this full height else,
 *                      the height stay the same as the View.
 *                      To calculate automatically you need to use the method handleOnLayout!
 *                    handleOnLayout: Give it to you first View! This one allow us to calculate automatically the height
 *                   }
 */
export const useContainerDimensions = () => {
  const insets = useSafeAreaInsets();
  const navbarDisplay = getNavbarDisplay();

  const [viewHeight, setViewHeight] = useState('auto');

  const insetsAddition = insets.top
    + insets.bottom
    + CONTAINER_MARGIN_BOTTOM
    + (navbarDisplay ? NAVBAR_HEIGHT : 0);

  const height = WINDOW.height - insetsAddition;
  const heightWithTopElements = height - TOP_ELEMENTS_HEIGHT - TOP_ELEMENTS_MARGIN_TOP - TOP_ELEMENTS_MARGIN_BOTTOM;

  return {
    width: WINDOW.width - insets.left - insets.right,
    heightFull: height,
    heightWithTopElements,
    height: viewHeight,
    insets: insetsAddition,
    handleOnLayout: e => {
      if (viewHeight !== 'auto') return;

      if (heightWithTopElements > e.nativeEvent.layout.height) {
        setViewHeight(heightWithTopElements);
      } else {
        setViewHeight(e.nativeEvent.layout.height + (navbarDisplay ? NAVBAR_HEIGHT : 0));
      }
    },
  };
};
