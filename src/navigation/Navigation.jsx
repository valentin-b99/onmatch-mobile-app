import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useStrapi } from 'hooks/strapi';

import Welcome from 'containers/Welcome/Welcome';
import Login from 'containers/Login/Login';
import ForgotPassword from 'containers/Login/ForgotPassword';
import Register from 'containers/Register/Register';
import TermsOfUse from 'containers/Register/TermsOfUse';
// import ConfirmEmail from 'containers/Register/ConfirmEmail'; // TODO
import MandatoryInfo from 'containers/Register/JobSeeker/AccountInformations/MandatoryInfo';
import CreateCvChoice from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvChoice';
import CreateCvMandatoryInfo from
  'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvMandatoryInfo';
import CreateCvEducationsInfo from
  'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvEducationsInfo';
import CreateCvExperiencesInfo from
  'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfo';
import CreateCvSkillsInfo from 'containers/Register/JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfo';
import Home from 'containers/Home/Home';
import Profile from 'containers/Profile/Profile';
import ApplicationList from 'containers/Offers/ApplicationList';
import Offer from 'containers/Offers/Offer';
import MessageList from 'containers/Messages/MessageList';
import Mydiscussion from 'containers/Messages/MyDiscussion';
import PreEntretien from 'containers/PreEntretien/PreEntretien';
import CvTheque from '../containers/CvTheque/CvTheque';
import Cv from '../containers/CvTheque/Cv';
import Record from '../containers/Record/Record';
import Settings from '../containers/Settings/Settings';
import NewOffer from '../containers/Offers/NewOffer';
import ContactTake from '../containers/Record/ContactTake';
import CreateCompany from '../containers/Register/JobSeeker/AccountInformations/CreateCompany';
import JobSeekerApplications from '../containers/Offers/JobSeekerApplications';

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

            <Stack.Screen name="LoginPage" component={Login} />
            <Stack.Screen name="ForgotPasswordPage" component={ForgotPassword} />
            <Stack.Screen name="RegisterPage" component={Register} />
            <Stack.Screen name="TermsOfUsePage" component={TermsOfUse} />
          </>
        ) : !currentUser.confirmed ? (
          currentUser.type === 'job_seeker' ? (
            <>
              <Stack.Screen name="JobSeeker/AccountInformations/MandatoryInfoPage" component={MandatoryInfo} />
              <Stack.Screen
                name="JobSeeker/AccountInformations/CreateCV/MandatoryInfoPage"
                component={CreateCvMandatoryInfo}
              />
              <Stack.Screen name="JobSeeker/AccountInformations/CreateCV/ChoicePage" component={CreateCvChoice} />
              <Stack.Screen
                name="JobSeeker/AccountInformations/CreateCV/CreateCvEducationInfoPage"
                component={CreateCvEducationsInfo}
              />
              <Stack.Screen
                name="JobSeeker/AccountInformations/CreateCV/CreateCvExperiencesInfoPage"
                component={CreateCvExperiencesInfo}
              />
              <Stack.Screen
                name="JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfoPage"
                component={CreateCvSkillsInfo}
              />
            </>
          ) : (
            <>
              {/*<Stack.Screen name="ConfirmEmailPage" component={ConfirmEmail}/>*/}
              <Stack.Screen
                name="JobSeeker/AccountInformations/CreateCV/MandatoryInfoPage"
                component={CreateCvMandatoryInfo}
              />
              <Stack.Screen name="Recruiter/CreateCompany" component={CreateCompany} />
            </>
          )
        ) : (
          <>
            <Stack.Screen name="HomePage" component={Home} />
            {/*<Stack.Screen name="HomePage" component={ContactTake}/>*/}

            {/*<Stack.Screen name="JobSeeker/AccountInformations/MandatoryInfoPage" component={MandatoryInfo} />*/}
            {/*<Stack.Screen name="JobSeeker/AccountInformations/CreateCV/ChoicePage" component={CreateCvChoice} />*/}

            <Stack.Screen name="ProfilePage" component={Profile} />
            <Stack.Screen name="CvThequePage" component={CvTheque} />
            <Stack.Screen name="CvPage" component={Cv} />
            <Stack.Screen name="ApplicationListPage" component={ApplicationList} />
            <Stack.Screen name="OfferPage" component={Offer} />
            <Stack.Screen name="JobSeekerApplications" component={JobSeekerApplications} />
            {/* todo translate the headerTitle */}
            <Stack.Screen
              name="SettingsPage"
              component={Settings}
              options={{ headerShown: true, headerTitle: 'Paramètres', headerBackTitle: '' }}
            />
            <Stack.Screen name="NewOfferPage" component={NewOffer} />
            <Stack.Screen name="MessageListPage" component={MessageList} />
            <Stack.Screen
              name="RecordPage"
              component={Record}
              initialParams={{ step: null, question: null, applicationId: null }} />
            <Stack.Screen name="MydiscussionPage" component={Mydiscussion} />
            <Stack.Screen name="PreEntretienPage" component={PreEntretien} />
            <Stack.Screen name="ContactTakePage" component={ContactTake} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
