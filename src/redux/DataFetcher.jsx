import { useEffect } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';

import { useStrapi } from 'hooks/strapi';

import { NO_LOGIN_PAGES } from 'navigation/pageMapping';

const DataFetcher = ({ children }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const { getToken } = useStrapi();
  const currentUserToken = getToken();

  useEffect(() => {
    if (NO_LOGIN_PAGES.includes(route.name) && currentUserToken) {
      navigation.navigate('HomePage');
    } else if (!NO_LOGIN_PAGES.includes(route.name) && !currentUserToken) {
      navigation.navigate('LoginPage');
    }
  }, [currentUserToken]);

  return children;
};

export default DataFetcher;
