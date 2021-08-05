import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as React from 'react';

import Welcome from '../containers/Welcome/Welcome.jsx'
import Login from '../containers/Login/Login.jsx'
import BottomBarJobSeeker from '../containers/BottomBarJobSeeker/BottomBarJobSeeker'
import BottomBarRecruiter from '../containers/BottomBarRecruiter/BottomBarRecruiter'


const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Welcome" component={Welcome} options={{header: () => null}}/>
        <Stack.Screen name="Login" component={Login} options={{header: () => null}}/>
        <Stack.Screen name="BottomBarJobSeeker" component={BottomBarJobSeeker} options={{header: () => null}}/>
        <Stack.Screen name="BottomBarRecruiter" component={BottomBarRecruiter} options={{header: () => null}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigation;