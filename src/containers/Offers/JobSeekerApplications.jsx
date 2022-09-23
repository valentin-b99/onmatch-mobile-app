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
import ErrorModal from '../../components/Modal/ErrorModal';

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
  const { findOne, getUrl, getUser } = useStrapi();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState([{}, false]);
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [jobSeekers, setJobSeekers] = useState([]);
  const currentUser = getUser();

  const getAllApplications = async () => {
    setLoading(true);
    await findOne('/recruiter/job-offers/applications/', params.id)
      .then(response => {
        setJobSeekers(response);
      })
      .catch(e => {
        setError(e);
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
      avatar={getUrl(currentUser?.avatar?.[0]?.url)}
      loading={loading}
      onPressAvatar={() => navigation.navigate('ProfilePage')}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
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
              key={value.id}
              firstName={value.user.firstName}
              lastName={value.user.lastName}
              avatar={value.user.avatar}
              profession={value.user.title}
              skills={value.user.skills}
              status={value.status}
              onPress={() => navigation.navigate('CvPage', {
                id: value.user.id,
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
        <CustomButton style={styles.button}>
          {t('modify')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default JobSeekerApplications;