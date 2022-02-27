import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { JobSeekerHome } from '../JobSeekerHome/JobSeekerHome';

import GLOBALS from '../../../../constants';
import JobSeekerProfile from '../Profile/JobSeekerProfile';
import Candidatures from '../Candidatures/Candidatures';


const Tab = createBottomTabNavigator();

const BottomBarJobSeeker = () => {
  return (
    <Tab.Navigator
      tabBarOptions={{
        inactiveTintColor: '#444444',
        activeTintColor: GLOBALS.COLOR.PRIMARY,
      }}
    >
      <Tab.Screen
        name="JobSeekerHome"
        component={JobSeekerHome}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="home"
              color={color}
              size={35}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Test"
        component={JobSeekerHome}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="message"
              color={color}
              size={35}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Test2"
        component={Candidatures}
        options={{

          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="file"
              color={color}
              size={35}
            />
          ),
          tabBarOptions: {
            showLabel: false,
          },
        }}
      />

      <Tab.Screen
        name="Test3"
        component={JobSeekerProfile}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="account"
              color={color}
              size={35}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomBarJobSeeker;
