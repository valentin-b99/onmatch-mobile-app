import React, { useState, useEffect, useCallback } from 'react';
import { Text, View, StyleSheet, RefreshControl, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';
import NoCardFound from 'components/Svg/NoCardFound';
import CVCard from 'components/Card/CVCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  title: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 26,
    marginBottom: 20,
  },
  searchBar: {
    marginBottom: 20,
  },
});

const RecruiterLastApplicationList = ({ navigation }) => {
  const { t } = useTranslation('recruiterLastApplicationListPage');
  const container = useContainerDimensions();
  const { find, getFileUrl, getUser } = useStrapi();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [applications, setApplications] = useState(null);
  const currentUser = getUser();

  const getApplications = () => {
    try {
      return find('/recruiters/job-offers/all/applications', { search });
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getApplications.title'), t('error.getApplications.message'));
    }
  };

  useEffect(async () => {
    const result = await getApplications();
    setApplications(result);
    setLoading(false);
  }, [search]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const result = await getApplications();
    setApplications(result);
    setRefreshing(false);
  }, [search]);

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
          {t('title')}
        </Text>
        <CustomRoundInput
          placeholder={t('searchPlaceholder')}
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
          {applications?.length === 0 ? (
            <View style={{ position: 'relative', top: '85%', display: 'flex', alignItems: 'center' }}>
              <NoCardFound />
              <Text style={{ textAlign: 'center', fontSize: 20, marginTop: '10%' }}>{t('noJobOfferApplication')}</Text>
            </View>
          ):(
            <View>
              {applications && applications.map(application => (
                <CVCard
                  key={application.user.userInformation.id}
                  firstName={application.user.userInformation.firstName}
                  lastName={application.user.userInformation.lastName}
                  avatar={application.user.userInformation.avatar}
                  title={application.user.userInformation.title}
                  skills={application.user.userSkills.map(us => us.skill)}
                  status={application.status}
                  onPress={() => navigation.navigate('CvPage', {
                    userId: application.user.id,
                    jobOfferId: application.jobOffer.id,
                  })}
                  /* longPressBottomModalProps={{
                    title: t('bottomModalTitle'),
                    buttons: [
                      {
                        key: 'delete',
                        text: t('bottomModalDeleteButton'),
                        squared: true,
                        onPress: () => null, // TODO
                      },
                      {
                        key: 'delete-and-report',
                        text: t('bottomModalDeleteAndReportButton'),
                        squared: true,
                        invertColor: true,
                        onPress: () => null, // TODO
                      },
                    ],
                  }} */
                />
              ))}
            </View>
          )}
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default RecruiterLastApplicationList;