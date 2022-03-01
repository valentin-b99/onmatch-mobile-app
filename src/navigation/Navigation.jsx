import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Welcome from 'containers/Welcome/Welcome';
import Welcome2 from 'containers/Welcome2/Welcome2';

import Navbar from './components/Navbar';

export const NAVBAR_JOB_SEEKER_TABS = [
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
];

export const NAVBAR_RECRUITER_TABS = [
  {
    name: 'Welcomer',
    component: Welcome,
    icon: 'home',
  },
  {
    name: 'Welcomer2',
    component: Welcome2,
    icon: 'message',
  },
];

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const noop = useMemo(() => ({ header: () => null }), []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="NavbarJobSeeker" component={Navbar.jobSeeker} options={noop} />
        <Stack.Screen name="NavbarRecruiter" component={Navbar.recruiter} options={noop} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
