import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import Welcome from 'containers/Welcome/Welcome';
import Welcome2 from 'containers/Welcome2/Welcome';

const TABS = {
  jobSeeker: [
    {
      name: 'Welcome',
      component: Welcome,
      icon: 'home',
    },
    {
      name: 'Welcome2',
      component: Welcome2,
      icon: 'message',
    },
  ],
  recruiter: [

  ],
};

const Tab = createBottomTabNavigator();

const Navbar = ({ isRecruiter }) => (
  <Tab.Navigator
    tabBarOptions={{
      inactiveTintColor: COLORS.DARK_GREY,
      activeTintColor: COLORS.BLUE,
    }}
  >
    {TABS[isRecruiter ? 'recruiter' : 'jobSeeker'].map(tab => (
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
        }}
      />
    ))}
  </Tab.Navigator>
);

export default Navbar;
