/* eslint-disable max-len */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useStrapi } from 'hooks/strapi';

import Welcome from 'containers/Welcome/Welcome';
import Login from 'containers/Login/Login';
import ForgotPassword from 'containers/Login/ForgotPassword';
import Register from 'containers/Register/Register';
import TermsOfUse from 'containers/Register/TermsOfUse';
import ConfirmEmail from 'containers/Register/ConfirmEmail';
import MandatoryInfo from 'containers/Register/JobSeeker/AccountInformations/MandatoryInfo';
import CreateCvChoice from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvChoice';
import CreateCvMandatoryInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvMandatoryInfo';
import CreateCvEducationsInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvEducationsInfo';
import CreateCvExperiencesInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfo';
import CreateCvSkillsInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfo';



import Home from 'containers/Home/Home';
import Profile from 'containers/Profile/Profile';
import ApplicationList from 'containers/Offers/ApplicationList';
import Offer from 'containers/Offers/Offer';
import MessageList from 'containers/Messages/MessageList';
import CvTheque from '../containers/CvTheque/CvTheque';
import Cv from '../containers/CvTheque/Cv';
import Record from '../containers/Record/Record';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const { getUser } = useStrapi();
  const currentUser = getUser();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!currentUser ? (
          <>
            <Stack.Screen name="WelcomePage" component={Welcome} />

<<<<<<< HEAD
            <Stack.Screen name="LoginPage" component={Login} />
            <Stack.Screen name="ForgotPasswordPage" component={ForgotPassword} />
=======
      <Stack.Screen name="RegisterPage" component={Register} />
      <Stack.Screen name="TermsOfUsePage" component={TermsOfUse} />
      <Stack.Screen name="ConfirmEmailPage" component={ConfirmEmail} />
      <Stack.Screen name="JobSeeker/AccountInformations/MandatoryInfoPage" component={MandatoryInfo} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/ChoicePage" component={CreateCvChoice} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/MandatoryInfo" component={CreateCvMandatoryInfo} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/CreateCvEducationInfo" component={CreateCvEducationsInfo} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfo"component={CreateCvExperiencesInfo} />
      <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfo"component={CreateCvSkillsInfo} />
>>>>>>> 379d139 (hotfix)

            <Stack.Screen name="RegisterPage" component={Register} />
            <Stack.Screen name="TermsOfUsePage" component={TermsOfUse} />
            <Stack.Screen name="ConfirmEmailPage" component={ConfirmEmail} />
          </>
        ) : (
          <>
            <Stack.Screen name="HomePage" component={Home} />

            <Stack.Screen name="JobSeeker/AccountInformations/MandatoryInfoPage" component={MandatoryInfo} />
            <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/ChoicePage" component={CreateCvChoice} />
            <Stack.Screen
              name="JobSeeker/AccountInformations/CreateCV/MandatoryInfo"
              component={CreateCvMandatoryInfo}
            />

            <Stack.Screen name="ProfilPage" component={Profile} />
            <Stack.Screen name="CvTheque" component={CvTheque} />
            <Stack.Screen name="Cv" component={Cv} />

            <Stack.Screen name="ApplicationListPage" component={ApplicationList} />
            <Stack.Screen name="OfferPage" component={Offer} />

            <Stack.Screen name="MessageListPage" component={MessageList} />

            <Stack.Screen name="RecordPage" component={Record} initialParams={{ step: null, message: null }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
