import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CVCard from 'components/Card/CVCard';
import CustomButton from 'components/Button/CustomButton';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  title: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 26,
    marginBottom: 11,
  },
  subtitle: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontSize: 21,
    marginBottom: 20,
  },
  searchBar: {
    marginBottom: 20,
  },
  button: {
  },
});

const JobSeekerApplications = ({ navigation }) => {
  const { t } = useTranslation('jobSeekerApplications');
  const container = useContainerDimensions();
  const { params } = useRoute();
  const { findOne, getFileUrl, getUser } = useStrapi();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [jobSeekers, setJobSeekers] = useState([]);
  const currentUser = getUser();

  const getAllApplications = async () => {
    setLoading(true);
    await findOne(`/recruiters/job-offers/${params.id}/applications/`)
      .then(response => {
        console.log(response);
        setJobSeekers(response);
      })
      .catch(e => {
        console.error(e);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(async () => {
    await getAllApplications();
  }, []);

  return (
    <Layout
      backButton
      large
      avatar={getFileUrl(currentUser?.avatar, 'avatar')}
      loading={loading}
      onPressAvatar={() => navigation.navigate('ProfilePage')}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View>
          <Text style={styles.title}>
            {params.title}
          </Text>
          <Text style={styles.subtitle}>
            {params.company.name}
          </Text>
          <CustomRoundInput
            placeholder={t('search')}
            value={search}
            onChangeText={setSearch}
            // onBlur={onRefresh}
            style={styles.searchBar}
          />
          {jobSeekers && jobSeekers.map(value => (
            <CVCard
              key={value.user.userInformation.id}
              firstName={value.user.userInformation.firstName}
              lastName={value.user.userInformation.lastName}
              avatar={value.user.userInformation.avatar}
              profession={value.user.userInformation.title}
              skills={value.user.userSkills}
              status={value.user.status}
              onPress={() => navigation.navigate('CvPage', {
                id: value.user.userInformation.id,
                me: false,
                jobApplication: true,
                jobApplicationId: params.id,
              })}
              longPressBottomModalProps={{
                title: t('bottomModalTitle'),
                buttons: [
                  {
                    key: 'delete',
                    text: t('bottomModalDeleteButton'),
                    squared: true,
                    onPress: () => null,
                  },
                  {
                    key: 'delete-and-report',
                    text: t('bottomModalDeleteAndReportButton'),
                    squared: true,
                    invertColor: true,
                    onPress: () => null,
                  },
                ],
              }}
            />
          ))}
        </View>
        <CustomButton style={styles.button} onPress={() => navigation.navigate('OfferPage', { id: params.id })}>
          {t('common:viewOffer')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default JobSeekerApplications;