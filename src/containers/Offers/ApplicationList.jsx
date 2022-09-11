import React, { useState, useEffect, useCallback } from 'react';
import { Text, View, StyleSheet, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import OfferCard from 'components/Card/OfferCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

import { useStrapi } from '../../hooks/strapi';
import CustomScrollView from '../../components/ScrollView/CustomScrollView';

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
  const { find, delete: del, getFileUrl, getUser } = useStrapi();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [offers, setOffers] = useState(null);
  const currentUser = getUser();

  const getApplications = () => {
    try {
      return find('/job-seekers/job-offers/applications', { search });
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  const getJobOffers = () => {
    try {
      return find('/recruiters/job-offers', { search });
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  const deleteApplication = async id => {
    try {
      return await del('/job-seekers/job-offers/applications', id);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  const deleteOffer = async id => {
    try {
      return await del('/recruiters/job-offers', id);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(async () => {
    setLoading(true);
    let result;
    if (currentUser.type === 'job_seeker')
      result = await getApplications();
    else
      result = await getJobOffers();
    result.reverse((a, b) => new Date(a.updated_at) - new Date(b.updated_at));
    setOffers(result);
    setLoading(false);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    let result;
    if (currentUser.type === 'job_seeker')
      result = await getApplications();
    else
      result = await getJobOffers();
    result.reverse((a, b) => new Date(a.updated_at) - new Date(b.updated_at));
    setOffers(result);
    setRefreshing(false);
  }, [search]);


  // eslint-disable-next-line no-unused-vars
  const handleDeleteApplication = id => async () => {
    if (currentUser?.type === 'job_seeker') {
      await deleteApplication(id);
      await getApplications();
      await onRefresh();
    } else {
      await deleteOffer(id);
      await getJobOffers();
      await onRefresh();
    }
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportApplication = id => () => {
    // TODO

    alert('coming soon');
  };

  return (
    <Layout
      large
      avatar={getFileUrl(currentUser?.avatar, 'avatar')}
      loading={loading}
      onPressAvatar={() => navigation.navigate('ProfilePage')}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t(currentUser?.type === 'job_seeker' ? 'titleJobSeeker' : 'titleRecruiter')}
        </Text>
        <CustomRoundInput
          placeholder={t(currentUser?.type === 'job_seeker' ? 'titleJobSeeker' : 'titleRecruiter')}
          value={search}
          onChangeText={setSearch}
          onBlur={onRefresh}
          style={styles.searchBar}
        />
        <CustomScrollView refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }>
          {offers && offers.map(value => (
            <OfferCard
              key={value.id}
              t={t}
              title={currentUser?.type === 'job_seeker' ? value.job_offer.title : value.title}
              logo={getFileUrl(value.company.logo, 'company')}
              status={currentUser?.type === 'job_seeker' ? value.status : 'none'}
              date={value.updated_at}
              onPress={() =>
                currentUser?.type === 'job_seeker'
                  ? navigation.navigate('OfferPage', { id: value.job_offer.id })
                  : navigation.navigate('JobSeekerApplications', value)}
              longPressBottomModalProps={{
                title: t('bottomModalTitle'),
                buttons: [
                  {
                    key: 'delete',
                    text: t('bottomModalDeleteButton'),
                    squared: true,
                    onPress: handleDeleteApplication(
                      currentUser?.type === 'job_seeker' ? value.job_offer.id : value.id),
                  },
                  {
                    key: 'delete-and-report',
                    text: t('bottomModalDeleteAndReportButton'),
                    squared: true,
                    invertColor: true,
                    onPress: handleDeleteAndReportApplication(
                      currentUser?.type === 'job_seeker' ? value.job_offer.id : value.id),
                  },
                ],
              }}
            />
          ))}
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default ApplicationList;