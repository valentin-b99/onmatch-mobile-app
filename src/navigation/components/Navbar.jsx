import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import { NAVBAR_JOB_SEEKER_TABS, NAVBAR_RECRUITER_TABS } from '../Navigation';

const Tab = createBottomTabNavigator();

const Navbar = ({ tabs }) => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: COLORS.BLUE,
      tabBarInactiveTintColor: COLORS.DARK_GREY,
    }}
  >
    {tabs.map(tab => (
      <Tab.Screen
        key={tab.name}
        name={tab.name}
        component={tab.component}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name={tab.icon}
              color={color}
              size={35}
            />
          ),
          header: () => null,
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
