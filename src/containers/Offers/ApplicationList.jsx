import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import OfferCard from 'components/Card/OfferCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { useStrapi } from '../../hooks/strapi';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  title: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 33,
    marginBottom: 20,
  },
  searchBar: {
    marginBottom: 20,
  },
});

const ApplicationList = ({ navigation }) => {
  const { t } = useTranslation('applicationListPage');
  const container = useContainerDimensions();
  const { request, getBaseUrl, getUser } = useStrapi();

  const [search, setSearch] = useState('');
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [offers, setOffers] = useState(null);
  const currentUser = getUser();

  const getApplications = async () => {
    try {
      const result = await request('GET', '/job-seeker/applications');
      setOffers(result);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(() => {
    getApplications();
  }, []);


  // eslint-disable-next-line no-unused-vars
  const handleDeleteApplication = id => () => {
    // TODO

    alert('coming soon');
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportApplication = id => () => {
    // TODO

    alert('coming soon');
  };

  return (
    <Layout large avatar={getBaseUrl() + currentUser.avatar[0].url} backButton scrollable>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t('title')}
        </Text>
        <CustomRoundInput
          placeholder={t('title')}
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />
        {offers && offers.map(value => (
          <OfferCard
            key={value.id}
            t={t}
            title={value.name}
            logo={getBaseUrl() + value.logo.url}
            status={value.status}
            date={value.created_at}
            onPress={() => navigation.navigate('OfferPage', { id: value.id })}
            longPressBottomModalProps={{
              title: t('bottomModalTitle'),
              buttons: [
                {
                  key: 'delete',
                  text: t('bottomModalDeleteButton'),
                  squared: true,
                  onPress: handleDeleteApplication(value.id),
                },
                {
                  key: 'delete-and-report',
                  text: t('bottomModalDeleteAndReportButton'),
                  squared: true,
                  invertColor: true,
                  onPress: handleDeleteAndReportApplication(value.id),
                },
              ],
            }}
          />
        ))}
      </View>
    </Layout>
  );
};

export default ApplicationList;