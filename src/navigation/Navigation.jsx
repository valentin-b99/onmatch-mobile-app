import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { useStrapi } from 'hooks/strapi';

import Welcome from 'containers/Welcome/Welcome';
import Login from 'containers/Login/Login';
import ForgotPassword from 'containers/Login/ForgotPassword';
import Register from 'containers/Register/Register';
import TermsOfUse from 'containers/Register/TermsOfUse';
import ConfirmEmail from 'containers/Register/ConfirmEmail';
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
import Discussion from 'containers/Messages/Discussion';
import PreEntretien from 'containers/PreEntretien/PreEntretien';
import CvTheque from 'containers/CvTheque/CvTheque';
import Cv from 'containers/CvTheque/Cv';
import Record from 'containers/Record/Record';
import Settings from 'containers/Settings/Settings';
import NewOffer from 'containers/Offers/NewOffer';
import ContactTake from 'containers/Record/ContactTake';
import CreateCompany from 'containers/Register/JobSeeker/AccountInformations/CreateCompany';
import JobSeekerApplications from 'containers/Offers/JobSeekerApplications';

const Stack = createNativeStackNavigator();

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
            <Stack.Screen name="JobSeekerApplications" component={JobSeekerApplications} />
            <Stack.Screen name="NewOfferPage" component={NewOffer} />
            <Stack.Screen name="PreEntretienPage" component={PreEntretien} />

            <Stack.Screen name="MessageListPage" component={MessageList} />
            <Stack.Screen name="DiscussionPage" component={Discussion} />

            <Stack.Screen
              name="RecordPage"
              component={Record}
              initialParams={{ step: null, question: null, applicationId: null }}
            />

            <Stack.Screen name="ContactTakePage" component={ContactTake} />

            {currentUser.type === 'job_seeker' ? (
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
                <Stack.Screen
                  name="JobSeeker/AccountInformations/CreateCV/MandatoryInfoPage"
                  component={CreateCvMandatoryInfo}
                />
                <Stack.Screen name="Recruiter/CreateCompany" component={CreateCompany} />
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
