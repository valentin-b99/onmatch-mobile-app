import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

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

const JobSeekerApplications = ({ navigation, route: { params: { id } } }) => {
  const { t } = useTranslation('applicationListPage');
  const container = useContainerDimensions();
  const { findOne, find, getFileUrl, getUser } = useStrapi();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [jobOffer, setJobOffer] = useState(null);
  const [jobSeekerApplications, setJobSeekerApplications] = useState([]);
  const currentUser = getUser();

  const getAllApplications = async () => {
    setLoading(true);
    await findOne('/recruiters/job-offers', id, { search })
      .then(setJobOffer)
      .catch(console.error);
    await find(`/recruiters/job-offers/${id}/applications`, { search })
      .then(setJobSeekerApplications)
      .catch(console.error);
    setLoading(false);
  };

  useEffect(() => {
    getAllApplications();
  }, []);

  return (
    <Layout
      backButton
      large
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      loading={loading}
      onPressAvatar={() => navigation.navigate('ProfilePage')}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View>
          <Text style={styles.title}>
            {jobOffer?.title}
          </Text>
          <Text style={styles.subtitle}>
            {jobOffer?.company?.name}
          </Text>
          <CustomRoundInput
            placeholder={t('searchPlaceholder')}
            value={search}
            onChangeText={setSearch}
            style={styles.searchBar}
          />
          <ScrollView style={{ height: typeof container.height !== 'string' ? container.height - 50 - 170 : 'auto' }}>
            {jobSeekerApplications?.map(value => (
              <CVCard
                key={value.user.userInformation.id}
                firstName={value.user.userInformation.firstName}
                lastName={value.user.userInformation.lastName}
                avatar={value.user.userInformation.avatar}
                title={value.user.userInformation.title}
                skills={value.user.userSkills.map(us => us.skill)}
                status={value.status}
                onPress={() => navigation.navigate('CvPage', {
                  userId: value.user.id,
                  jobOfferId: id,
                })}
                longPressBottomModalProps={{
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
                }}
              />
            ))}
          </ScrollView>
        </View>
        <CustomButton style={styles.button} onPress={() => navigation.navigate('OfferPage', { id: jobOffer.id })}>
          {t('common:viewOffer')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default JobSeekerApplications;