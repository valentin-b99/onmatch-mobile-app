import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Welcome from 'containers/Welcome/Welcome';
import Welcome2 from 'containers/Welcome2/Welcome';

const Stack = createStackNavigator();

const Navigation = () => {
  const noop = useMemo(() => ({ header: () => null }), []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Welcome" component={Welcome} options={noop} />
        <Stack.Screen name="Welcome2" component={Welcome2} options={noop} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
