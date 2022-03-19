import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Welcome from 'containers/Welcome/Welcome';
import Login from 'containers/Login/Login';
import ForgotPassword from 'containers/Login/ForgotPassword';
import Register from 'containers/Register/Register';
import TermsOfUse from 'containers/Register/TermsOfUse';
import ConfirmEmail from 'containers/Register/ConfirmEmail';
import MandatoryInfo from 'containers/Register/JobSeeker/AccountInformations/MandatoryInfo';
import CreateCvChoice from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvChoice';
import CreateCvMandatoryInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvMandatoryInfo';
import Home from 'containers/Home/Home';

import Welcome2 from 'containers/Welcome2/Welcome2'; // TODO REMOVE

import Navbar from './components/Navbar';

export const NAVBAR_JOB_SEEKER_TABS = [
  {
    name: 'Welcome',
    component: Welcome,
    icon: 'home',
  },
  {
    name: 'messages',
    component: Welcome2,
    icon: 'chat',
  },
];

export const NAVBAR_RECRUITER_TABS = [
  {
    name: 'Welcomer',
    component: Welcome,
    icon: 'home',
  },
  {
    name: 'messages',
    component: Welcome2,
    icon: 'message',
  },
];

const Stack = createNativeStackNavigator();

const Navigation = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WelcomePage" component={Welcome} />

      <Stack.Screen name="LoginPage" component={Login} />
      <Stack.Screen name="ForgotPasswordPage" component={ForgotPassword} />

      <Stack.Screen name="RegisterPage" component={Register} />
      <Stack.Screen name="TermsOfUsePage" component={TermsOfUse} />
      <Stack.Screen name="ConfirmEmailPage" component={ConfirmEmail} />
      <Stack.Screen name="JobSeeker/AccountInformations/MandatoryInfoPage" component={MandatoryInfo} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/ChoicePage" component={CreateCvChoice} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/MandatoryInfo" component={CreateCvMandatoryInfo} />

      <Stack.Screen name="HomePage" component={Home} />

      <Stack.Screen name="NavbarJobSeeker" component={Navbar.JobSeeker} />
      <Stack.Screen name="NavbarRecruiter" component={Navbar.Recruiter} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default Navigation;
