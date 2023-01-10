import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { enableScreens } from 'react-native-screens';

import { useStrapi } from 'hooks/strapi';

import Welcome from 'containers/Welcome/Welcome';
import Login from 'containers/Login/Login';
import ForgotPassword from 'containers/Login/ForgotPassword/ForgotPassword';
import ForgotPasswordCode from 'containers/Login/ForgotPassword/ForgotPasswordCode';
import ForgotPasswordNewPassword from 'containers/Login/ForgotPassword/ForgotPasswordNewPassword';
import Register from 'containers/Register/Register';
import TermsOfUse from 'containers/Register/TermsOfUse';
import ConfirmEmail from 'containers/Register/ConfirmEmail';
import CreateCvChoice from 'containers/Register/JobSeeker/CreateCV/CreateCvChoice';
import CreateCvEducationsList from 'containers/Register/JobSeeker/CreateCV/Educations/EducationsList';
import CreateCvCreateEducation from 'containers/Register/JobSeeker/CreateCV/Educations/CreateEducation';
import CreateCvExperiencesList from 'containers/Register/JobSeeker/CreateCV/Experiences/ExperiencesList';
import CreateCvCreateExperience from 'containers/Register/JobSeeker/CreateCV/Experiences/CreateExperience';
import CreateCvSkills from 'containers/Register/JobSeeker/CreateCV/CreateCvSkills';
import JobResearchInformation from 'containers/Register/JobSeeker/JobResearchInformation';
import CreateCompany from 'containers/Register/Recruiter/CreateCompany';
import Home from 'containers/Home/Home';
import Profile from 'containers/Profile/Profile';
import ApplicationList from 'containers/Offers/ApplicationList';
import Offer from 'containers/Offers/Offer';
import MessageList from 'containers/Messages/MessageList';
import Discussion from 'containers/Messages/Discussion';
import PreEntretien from 'containers/PreEntretien/PreEntretien';
import CvTheque from 'containers/CvTheque/CvTheque';
import Cv from 'containers/CvTheque/Cv';
import Record from 'containers/Record/Record';
import Settings from 'containers/Settings/Settings';
import NewOffer from 'containers/Offers/NewOffer';
import ContactTake from 'containers/Record/ContactTake';
import JobSeekerApplications from 'containers/Offers/JobSeekerApplications';
import UserInformation from 'containers/Register/UserInformation';
import OutGoingCall from 'containers/VideoCall/OutGoingCall';
import IncomingCall from 'containers/VideoCall/IncomingCall';
import RecruiterLastApplicationList from 'containers/Offers/RecruiterLastApplicationList';

const Stack = createNativeStackNavigator();

enableScreens(true);

const Navigation = () => {
  const { t } = useTranslation('headers');
  const { getToken, getUser, setUser, fetchUser } = useStrapi();
  const currentUser = getUser();
  const currentToken = getToken();

  useEffect(() => {
    if (currentToken) {
      fetchUser();
    }
  }, [currentToken]);

  useEffect(() => {
    if (!currentToken) {
      setUser(null);
    } else {
      fetchUser();
    }
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!currentUser ? (
          <>
            <Stack.Screen name="WelcomePage" component={Welcome} />

            <Stack.Screen name="LoginPage" component={Login} />

            <Stack.Screen name="ForgotPasswordPage" component={ForgotPassword} />
            <Stack.Screen name="ForgotPasswordCodePage" component={ForgotPasswordCode} />
            <Stack.Screen name="ForgotPasswordNewPasswordPage" component={ForgotPasswordNewPassword} />

            <Stack.Screen name="RegisterPage" component={Register} />
            <Stack.Screen name="ConfirmEmailPage" component={ConfirmEmail} initialParams={{ email: null }} />
          </>
        ) : (
          <>
            <Stack.Screen name="HomePage" component={Home} />

            <Stack.Screen name="ProfilePage" component={Profile} />
            <Stack.Screen
              name="SettingsPage"
              component={Settings}
              options={{ headerShown: true, headerTitle: t('settings'), headerBackTitle: '' }}
            />

            <Stack.Screen name="CvThequePage" component={CvTheque} />
            <Stack.Screen name="CvPage" component={Cv} />

            <Stack.Screen name="ApplicationListPage" component={ApplicationList} />
            <Stack.Screen name="OfferPage" component={Offer} />
            <Stack.Screen name="JobSeekerApplicationsPage" component={JobSeekerApplications} />
            <Stack.Screen name="NewOfferPage" component={NewOffer} />
            <Stack.Screen name="PreEntretienPage" component={PreEntretien} />

            <Stack.Screen name="MessageListPage" component={MessageList} />
            <Stack.Screen name="DiscussionPage" component={Discussion} />

            <Stack.Screen name="OutGoingCallPage" component={OutGoingCall} />
            <Stack.Screen name="IncomingCallPage" component={IncomingCall} />

            <Stack.Screen name="RecruiterLastApplicationListPage" component={RecruiterLastApplicationList} />

            <Stack.Screen
              name="RecordPage"
              component={Record}
              initialParams={{ step: null, question: null, applicationId: null }}
            />

            <Stack.Screen name="ContactTakePage" component={ContactTake} />

            <Stack.Screen name="UserInformationPage" component={UserInformation} />

            {currentUser.type === 'job_seeker' ? (
              <>
                <Stack.Screen name="JobSeeker/CreateCV/ChoicePage" component={CreateCvChoice} />

                <Stack.Screen name="JobSeeker/CreateCV/EducationsListPage" component={CreateCvEducationsList} />
                <Stack.Screen name="JobSeeker/CreateCV/CreateEducationPage" component={CreateCvCreateEducation} />

                <Stack.Screen name="JobSeeker/CreateCV/ExperiencesListPage" component={CreateCvExperiencesList} />
                <Stack.Screen name="JobSeeker/CreateCV/CreateExperiencePage" component={CreateCvCreateExperience} />

                <Stack.Screen name="JobSeeker/CreateCV/CreateCvSkillsPage" component={CreateCvSkills} />

                <Stack.Screen name="JobSeeker/JobResearchInformationPage" component={JobResearchInformation} />
              </>
            ) : (
              <>
                <Stack.Screen name="Recruiter/CreateCompanyPage" component={CreateCompany} />
              </>
            )}
          </>
        )}

        <Stack.Screen name="TermsOfUsePage" component={TermsOfUse} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
