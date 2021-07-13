import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as React from 'react';
import { ColorSchemeName } from 'react-native';

import Welcome from '../containers/Welcome/Welcome.jsx'
import Login from '../containers/Login/Login.jsx'


const Stack = createStackNavigator();

function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Welcome" component={Welcome} options={{header: () => null}}/>
        <Stack.Screen name="Login" component={Login} options={{header: () => null}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigation;