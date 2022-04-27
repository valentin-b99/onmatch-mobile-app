import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import OfferCard from 'components/Card/OfferCard';
import CustomRoundInput from 'components/Input/CustomRoundInput';

import jobSeekerConnected from 'mockData/jobSeekerConnected';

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

  const [search, setSearch] = useState('');
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [offers, setOffers] = useState(jobSeekerConnected.applications
    .map(a => ({ ...a, offer: jobSeekerConnected.offersAvailable.find(oa => oa.id === a.offer_id) }))
  );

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
    <Layout large avatar={jobSeekerConnected.avatar} backButton scrollable>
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
        {offers.map(value => (
          <OfferCard
            key={value.id}
            t={t}
            title={value.offer.title}
            logo={value.offer.company.logo}
            status={value.status}
            date={value.applied_at}
            onPress={() => navigation.navigate('OfferPage', { id: value.offer_id })}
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