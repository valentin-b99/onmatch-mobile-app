import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import COLORS from 'constants/colors';

import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import CenteredOvalGradient from './components/Gradient/CenteredOvalGradient';
import TiltedOvalGradient from './components/Gradient/TiltedOvalGradient';
import WaveGradient from './components/Gradient/WaveGradient';
import FullGradient from './components/Gradient/FullGradient';

export const LATERAL_PADDING = 20;
export const TOP_ELEMENTS_HEIGHT = 54;
export const TOP_ELEMENTS_MARGIN_TOP = 10;
export const TOP_ELEMENTS_MARGIN_BOTTOM = 20;
export const CONTAINER_MARGIN_BOTTOM = 20;

const styles = StyleSheet.create({
  containerWrapper: {
    paddingTop: StatusBar.currentHeight,
    flex: 1,
    backgroundColor: COLORS.WHITE,
    overflow: 'hidden',
  },
  container: {
    paddingStart: LATERAL_PADDING,
    paddingEnd: LATERAL_PADDING,
  },
  topElements: {
    flexDirection: 'row',
    alignItems: 'center',
    height: TOP_ELEMENTS_HEIGHT,
    marginTop: TOP_ELEMENTS_MARGIN_TOP,
    marginBottom: TOP_ELEMENTS_MARGIN_BOTTOM,
  },
  leftButton: {
    marginRight: 'auto',
  },
  avatar: {
    marginLeft: 'auto',
    backgroundColor: COLORS.WHITE_07,
  },
});

/**
 * This is our layout for all pages. This one is use in all pages.
 * Paddings and background gradients are setup.
 *
 * @param {boolean} scrollable - Define if the page is scrollable (with the gradient).
 * @param {string} type - Define the type of the background.
 *                        Choices: centeredOval (default) / tiltedOval / wave / full / none
 * @param {boolean} medium - Define if the background gradient is medium.
 *                           Only for type wave
 * @param {boolean} large - Define if the background gradient is large.
 *                          Only for type centeredOval / tiltedOval / wave
 * @param {string} avatar - Define the avatar link of the user connected if we want to display it.
 * @param {Function} onPressAvatar - Define the action when user click on the avatar. Only used if avatar is display.
 * @param {boolean|Function} backButton - Define if the back button is display & the action on click.
 *                                        If it is a boolean, you need to give navigation object and automatically
 *                                        this button will go to the previous page.
 *                                        If it is a function this button will exetute your function and you don't
 *                                        need to give navigation.
 * @param {Function} closeButton - Define if the close button is display & the action on click.
 *                                Cannot be use with backButton.
 * @param {object} containerStyle - Define more container style if needed.
 * @param {object} children - Define the content of the page.
 * @param {boolean} loading - Define if the loading screen should be displayed.
 *                            Default: false
 * @param {boolean} hideNavbar - Define if the bottom navbar is hide.
 *                               If true, the navigation object is required.
 *                               Default: false
 * @param {object} navigation - Define the navigation object with nav method for hide navbar when the
 *                              loading screen is here or hide navbar.
 *                              This props is required if:
 *                                - The loading screen is display
 *                                - Navbar is hidden
 *                                - backButton props is true
 */
const Layout = ({
  scrollable = false,
  type = 'centeredOval',
  medium = false,
  large = false,
  avatar = null,
  onPressAvatar,
  backButton,
  closeButton,
  containerStyle,
  children,
  loading = false,
  hideNavbar = false,
  navigation,
}) => {
  const ContainerComponent = scrollable ? ScrollView : View;

  useEffect(() => {
    if (!navigation) return;

    if (hideNavbar) {
      navigation.setOptions({ tabBarStyle: { display: 'none' } });
    } else {
      navigation.setOptions({ tabBarStyle: { display: 'flex' } });
    }
  }, [hideNavbar, navigation]);

  const handleBack = () => {
    if (!navigation) return;

    navigation.goBack();
  };

  return (
    <View style={styles.containerWrapper}>
      <LoadingScreen loading={loading} navigation={navigation} />
      <ContainerComponent>
        {type === 'centeredOval' ? (
          <CenteredOvalGradient large={large} />
        ) : type === 'tiltedOval' ? (
          <TiltedOvalGradient large={large} />
        ) : type === 'wave' ? (
          <WaveGradient medium={medium} large={large} />
        ) : type === 'full' ? (
          <FullGradient />
        ) : null}
        <SafeAreaView style={[styles.container, containerStyle]}>
          {(backButton || closeButton || avatar) && (
            <View style={styles.topElements}>
              {(backButton || closeButton) && (
                <CustomTouchableOpacity
                  onPress={backButton
                    ? typeof backButton === 'function'
                      ? backButton
                      : handleBack
                    : closeButton
                  }
                  style={styles.leftButton}
                  activeOpacity={0.7}
                >
                  {backButton && (
                    <Entypo name="chevron-thin-left" size={32} color={COLORS.WHITE} />
                  )}
                  {closeButton && (
                    <AntDesign name="close" size={32} color={COLORS.WHITE} />
                  )}
                </CustomTouchableOpacity>
              )}
              {avatar && (
                <CustomAvatar uri={avatar} onPress={onPressAvatar} style={styles.avatar} />
              )}
            </View>
          )}
          {children}
        </SafeAreaView>
      </ContainerComponent>
    </View>
  );
};

export default Layout;
