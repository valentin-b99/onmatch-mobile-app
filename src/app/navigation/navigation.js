import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as React from 'react';

import Welcome from '../containers/Welcome/Welcome';
import Login from '../containers/Login/Login';
import Register from '../containers/Register/Register';
import WhoAreYou from '../containers/Register/WhoAreYou';
import PersonalInformations from '../containers/Register/JobSeeker/PersonalInformations';
import DoYouHaveCv from '../containers/Register/JobSeeker/DoYouHaveCv';
import GlobalInformations from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/GlobalInformations';
import Formations from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Formations';
import Experience from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Experience';
import Competence from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Competence';
import Loisir from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Loisir';
import FewInformations from '../containers/Register/Recruiter/FewInformations';
import Research from '../containers/Register/Recruiter/Research';
import BottomBarJobSeeker from '../containers/BottomBarJobSeeker/BottomBarJobSeeker';
import BottomBarRecruiter from '../containers/BottomBarRecruiter/BottomBarRecruiter';

const Stack = createStackNavigator();
// eslint-disable-next-line no-unused-vars
const Tab = createBottomTabNavigator();

function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Welcome"
          component={Welcome}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ header: () => null }}
        />
        {/* name: Register */}
        <Stack.Screen
          name="BottomBarRecruiter"
          component={Register}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="WhoAreYou"
          component={WhoAreYou}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="PersonalInformations"
          component={PersonalInformations}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="DoYouHaveCv"
          component={DoYouHaveCv}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="GlobalInformations"
          component={GlobalInformations}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Formations"
          component={Formations}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Experience"
          component={Experience}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Competence"
          component={Competence}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Loisir"
          component={Loisir}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="FewInformations"
          component={FewInformations}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Research"
          component={Research}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="Register"
          component={BottomBarRecruiter}
          options={{ header: () => null }}
        />
        <Stack.Screen
          name="BottomBarJobSeeker"
          component={BottomBarJobSeeker}
          options={{ header: () => null }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigation;
