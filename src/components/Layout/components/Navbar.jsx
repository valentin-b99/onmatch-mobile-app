import React, { useEffect, useMemo } from 'react';
import { Keyboard, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';

import { getNavbarDisplay, getNavbarKeyboard } from 'redux/navbar/selector';
import { keyboardIsShow as setKeyboardIsShow, keyboardIsHide as setKeyboardIsHide } from 'redux/navbar/actions';

import { NAVBAR_JOB_SEEKER_TABS, NAVBAR_RECRUITER_TABS } from 'navigation/navbar';

export const NAVBAR_HEIGHT = 50;

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    width: WINDOW.width,
    height: NAVBAR_HEIGHT,
    bottom: 0,
    left: 0,
    backgroundColor: COLORS.WHITE,
    borderTopWidth: 1,
    borderTopColor: COLORS.GREY_EXTRA_LIGHT,

    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bar: {
    height: NAVBAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  messagesNumberContainer: {
    position: 'absolute',
    top: -3,
    right: -5,
    backgroundColor: COLORS.BLUE_LIGHT,
    borderRadius: 50,
    paddingTop: 2,
    paddingBottom: 2,
    paddingRight: 5,
    paddingLeft: 5,
  },
  messagesNumber: {
    color: COLORS.WHITE,
    fontSize: 10,
    fontWeight: 'bold',
  },
});

const Navbar = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const navbarDisplay = getNavbarDisplay();
  const keyboardIsShow = getNavbarKeyboard();
  const { getUser } = useStrapi();
  const currentUser = getUser();

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      dispatch(setKeyboardIsShow());
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      dispatch(setKeyboardIsHide());
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const tabs = useMemo(
    () => currentUser?.type === 'recruiter'
      ? NAVBAR_RECRUITER_TABS
      : NAVBAR_JOB_SEEKER_TABS,
    [currentUser?.type]
  );

  if (!navbarDisplay || keyboardIsShow) return null;

  return (
    <View style={[styles.wrapper, { height: styles.wrapper.height + insets.bottom }]}>
      <View style={styles.bar}>
        {tabs.map(tab => (
          <TouchableOpacity key={tab.name} onPress={() => navigation.navigate(tab.name)} activeOpacity={1}>
            {tab.name === 'MessageListPage' ? (
              <View>
                <MaterialCommunityIcons
                  name={tab.icon}
                  color={route.name === tab.name ? COLORS.BLUE : COLORS.DARK_GREY}
                  size={35}
                />
                {currentUser?.messagesUnRead > 0 && (
                  <View style={styles.messagesNumberContainer}>
                    <Text style={styles.messagesNumber}>{currentUser.messagesUnRead}</Text>
                  </View>
                )}
              </View>
            ) : (
              <MaterialCommunityIcons
                name={tab.icon}
                color={route.name === tab.name ? COLORS.BLUE : COLORS.DARK_GREY}
                size={35}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Navbar;
