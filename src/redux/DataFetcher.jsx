/* eslint-disable no-unused-vars */
import { useEffect } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';

import { useStrapi } from 'hooks/strapi';

import { NO_LOGIN_PAGES } from 'navigation/pageMapping';

const DataFetcher = ({ children }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { getUser } = useStrapi();
  const currentUser = getUser();

  /*useEffect(() => {
    console.error(route.name);
    console.error('-------------');
    if (currentUser?.email === undefined) return;

    if (NO_LOGIN_PAGES.includes(route.name) && currentUser?.email) {
      //console.error(NO_LOGIN_PAGES,route.name, NO_LOGIN_PAGES.includes(route.name), currentUser?.email);
      //console.error('move to home');
      //navigation.navigate('HomePage');
    } else if (!NO_LOGIN_PAGES.includes(route.name) && currentUser === null) {
      navigation.navigate('LoginPage');
    }
  }, [currentUser]);*/

  return children;
};

export default DataFetcher;
