import React, { useState, useEffect, useCallback } from 'react';
import { Text, View, StyleSheet, RefreshControl, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import OfferCard from 'components/Card/OfferCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';
import NoCardFound from 'components/Svg/NoCardFound';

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
  const [offers, setOffers] = useState(null);
  const currentUser = getUser();

  const getApplications = () => {
    try {
      return find('/job-seekers/job-offers/applications', { search });
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getApplications.title'), t('error.getApplications.message'));
    }
  };

  const getJobOffers = () => {
    try {
      return find('/recruiters/job-offers', { search });
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getJobOffers.title'), t('error.getJobOffers.message'));
    }
  };

  const deleteApplication = async id => {
    try {
      return await del('/job-seekers/job-offers/applications', id);
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.deleteApplication.title'), t('error.deleteApplication.message'));
    }
  };

  const deleteOffer = async id => {
    try {
      return await del('/recruiters/job-offers', id);
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.deleteOffer.title'), t('error.deleteOffer.message'));
    }
  };

  useEffect(async () => {
    let result;
    if (currentUser.type === 'job_seeker') {
      result = await getApplications();
    } else {
      result = await getJobOffers();
    }
    setOffers(result);
    setLoading(false);
  }, [search]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    let result;
    if (currentUser.type === 'job_seeker') {
      result = await getApplications();
    } else {
      result = await getJobOffers();
    }
    setOffers(result);
    setRefreshing(false);
  }, [search]);

  const handleDeleteApplication = id => async () => {
    if (currentUser?.type === 'job_seeker') {
      await deleteApplication(id);
      await onRefresh();
    } else {
      await deleteOffer(id);
      await onRefresh();
    }
  };

  const handleDeleteAndReportApplication = id => async () => {
    if (currentUser?.type === 'job_seeker') {
      await deleteApplication(id);
      await onRefresh();
    } else {
      await deleteOffer(id);
      await onRefresh();
    }
    // TODO
  };

  return (
    <Layout
      small
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      loading={loading}
      backButton
      onPressAvatar={() => navigation.navigate('ProfilePage')}
    >
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t(currentUser?.type === 'job_seeker' ? 'titleJobSeeker' : 'titleRecruiter')}
        </Text>
        <CustomRoundInput
          placeholder={t(currentUser?.type === 'job_seeker'
            ? 'jobSeekerSearchPlaceholder'
            : 'recruiterSearchPlaceholder')
          }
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
          {offers?.length === 0 ? (
            <View style={{ position: 'relative', top: '85%', display: 'flex', alignItems: 'center' }}>
              <NoCardFound />
              {currentUser?.type === 'job_seeker' ? (
                <Text style={{ textAlign: 'center', fontSize: 20, marginTop: '10%' }}>{t('noJobApplication')}</Text>
              ) : (
                <Text style={{ textAlign: 'center', fontSize: 20, marginTop: '10%' }}>{t('noJobOffer')}</Text>
              )}
            </View>
          ):(
            <View>
              {offers && offers.map(value => (
                <OfferCard
                  key={value.id}
                  t={t}
                  title={currentUser?.type === 'job_seeker' ? value.jobOffer?.title : value.title}
                  logo={getFileUrl(value.jobOffer?.company?.logo ?? value.company?.logo, 'company')}
                  status={currentUser?.type === 'job_seeker' ? value.status : 'none'}
                  date={value.updatedAt}
                  onPress={() =>
                    currentUser?.type === 'job_seeker'
                      ? navigation.navigate('OfferPage', { id: value.jobOffer.id })
                      : navigation.navigate('JobSeekerApplicationsPage', { id: value.id })}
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
          )}
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default ApplicationList;