import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import { NAVBAR_JOB_SEEKER_TABS, NAVBAR_RECRUITER_TABS } from '../Navigation';

const styles = StyleSheet.create({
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

const Tab = createBottomTabNavigator();

const Navbar = ({ tabs }) => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: COLORS.BLUE,
      tabBarInactiveTintColor: COLORS.DARK_GREY,
      tabBarHideOnKeyboard: true,
      tabBarShowLabel: false,
      headerShown: false,
    }}
  >
    {tabs.map(tab => (
      <Tab.Screen
        key={tab.name}
        name={tab.name}
        component={tab.component}
        options={{
          tabBarIcon: ({ color }) => tab.name === 'messages' ? (
            <View>
              <MaterialCommunityIcons
                name={tab.icon}
                color={color}
                size={35}
              />
              <View style={styles.messagesNumberContainer}>
                <Text style={styles.messagesNumber}>2</Text>
              </View>
            </View>
          ) : (
            <MaterialCommunityIcons
              name={tab.icon}
              color={color}
              size={35}
            />
          ),
        }}
      />
    ))}
  </Tab.Navigator>
);

const jobSeeker = () => <Navbar tabs={NAVBAR_JOB_SEEKER_TABS} />;
const recruiter = () => <Navbar tabs={NAVBAR_RECRUITER_TABS} />;

export default {
  jobSeeker,
  recruiter,
};
