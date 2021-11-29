import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as React from 'react';

import Welcome from '../containers/Welcome/Welcome';
import Login from '../containers/Login/Login';
<<<<<<< HEAD
import ForgotPassword from '../containers/Login/Password/ForgotPassword';
import NewPassword from '../containers/Login/Password/NewPassword';
import ConfirmChangePassword from '../containers/Login/Password/ConfirmChangePassword';
import ChangementDone from '../containers/Login/Password/ChangementDone';
=======
import ForgetPassword from '../containers/Login/ForgetPassword';
>>>>>>> 3519dd5 (feature/DEV-88: Changement enregistrement chercheur d'emplois)
import Register from '../containers/Register/Register';
import WhoAreYou from '../containers/Register/WhoAreYou';
import PersonalInformations from '../containers/Register/JobSeeker/PersonalInformations';
import DoYouHaveCv from '../containers/Register/JobSeeker/DoYouHaveCv';
import GlobalInformations from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/GlobalInformations';
import Formations from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Formations';
import Etudes from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Etudes';
import SaveFormations from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/SaveFormation';
import Experience from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Experience';
import Competence from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Competence';
import Loisir from '../containers/Register/JobSeeker/CreateCV/PersonalInformations/Loisir';
import FewInformations from '../containers/Register/Recruiter/FewInformations';
import Research from '../containers/Register/Recruiter/Research';
import BottomBarJobSeeker from '../containers/BottomBarJobSeeker/BottomBarJobSeeker';
import BottomBarRecruiter from '../containers/BottomBarRecruiter/BottomBarRecruiter';
import Candidature from '../containers/Candidatures/Candidature';
import Candidatures from '../containers/Candidatures/Candidatures';
import Record from '../containers/RecordScreen/Record';

const Stack = createStackNavigator();

function Navigation() {
  const noop = React.useMemo(() => ({ header: () => null }), []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Welcome"
          component={Welcome}
          options={noop}
        />
        <Stack.Screen
          name="Login"
          component={Login}
          options={noop}
        />
<<<<<<< HEAD
         <Stack.Screen
          name="ForgotPassword"
          component={ForgotPassword}
          options={noop}
        />
        <Stack.Screen
          name="NewPassword"
          component={NewPassword}
          options={noop}
        />
        <Stack.Screen
          name="ConfirmChangePassword"
          component={ConfirmChangePassword}
          options={noop}
        />
         <Stack.Screen
          name="ChangementDone"
          component={ChangementDone}
=======
        <Stack.Screen
          name="ForgetPassword"
          component={ForgetPassword}
>>>>>>> 3519dd5 (feature/DEV-88: Changement enregistrement chercheur d'emplois)
          options={noop}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={noop}
        />
        <Stack.Screen
          name="WhoAreYou"
          component={WhoAreYou}
          options={noop}
        />
        <Stack.Screen
          name="PersonalInformations"
          component={PersonalInformations}
          options={noop}
        />
        <Stack.Screen
          name="DoYouHaveCv"
          component={DoYouHaveCv}
          options={noop}
        />
        <Stack.Screen
          name="GlobalInformations"
          component={GlobalInformations}
          options={noop}
        />
        <Stack.Screen
          name="Formations"
          component={Formations}
          options={noop}
        />
        <Stack.Screen
          name="Etudes"
          component={Etudes}
          options={noop}
        />
        <Stack.Screen
          name="SaveFormations"
          component={SaveFormations}
          options={noop}
        />
        <Stack.Screen
          name="Experience"
          component={Experience}
          options={noop}
        />
        <Stack.Screen
          name="Competence"
          component={Competence}
          options={noop}
        />
        <Stack.Screen
          name="Loisir"
          component={Loisir}
          options={noop}
        />
        <Stack.Screen
          name="FewInformations"
          component={FewInformations}
          options={noop}
        />
        <Stack.Screen name="Research" component={Research} options={noop} />
        <Stack.Screen
          name="BottomBarRecruiter"
          component={BottomBarRecruiter}
          options={noop}
        />
        <Stack.Screen
          name="BottomBarJobSeeker"
          component={BottomBarJobSeeker}
          options={noop}
        />
        <Stack.Screen
          name="Candidature"
          component={Candidature}
          options={noop}
        />
        <Stack.Screen
          name="Candidatures"
          component={Candidatures}
          options={noop}
        />
        <Stack.Screen
          name="Record"
          component={Record}
          options={noop}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Navigation;
