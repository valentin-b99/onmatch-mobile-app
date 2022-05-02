import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Layout from '../../components/Layout/Layout';
import { useContainerDimensions } from '../../hooks/container';
import jobSeekerConnected from '../../mockData/jobSeekerConnected';
import CustomRoundInput from '../../components/Input/CustomRoundInput';
import COLORS from '../../constants/colors';
import CVCard from './components/CVCard';
import recruiterConnected from '../../mockData/recruiterConnected';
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

const CvTheque = ({ navigation }) => {
  const { t } = useTranslation('cvThequePage');
  const { request, getBaseUrl, getUser } = useStrapi();
  const currentUser = getUser();
  const container = useContainerDimensions();

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [cv, setCv] = useState([]);

  const getCvs = async () => {
    try {
      setLoading(true);
      const result = await request('GET', '/recruiter/cvs');
      setCv(result);
      setLoading(false);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(() => {
    getCvs()
  }, []);

  // eslint-disable-next-line no-unused-vars
  const handleDeleteMessage = id => () => {
    // TODO

    alert('coming soon');
  };

  // eslint-disable-next-line no-unused-vars
  const handleDeleteAndReportMessage = id => () => {
    // TODO

    alert('coming soon');
  };

  return (
    <Layout large avatar={getBaseUrl() + currentUser.avatar[0].url } backButton scrollable loading={loading}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Text style={styles.title}>
          {t('title')}
        </Text>
        <CustomRoundInput
          placeholder={t('searchPlaceholder')}
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />
        {cv.map(value => (
          <CVCard
            key={value.id}
            t={t}
            firstName={value.firstName}
            lastName={value.lastName}
            avatar={value.avatar}
            profession={value.title}
            skills={value.skills}
            onPress={() => navigation.navigate('CvPage', { id: value.id, me: false })}
            longPressBottomModalProps={{
              title: t('bottomModalTitle'),
              buttons: [
                {
                  key: 'delete',
                  text: t('bottomModalDeleteButton'),
                  squared: true,
                  onPress: handleDeleteMessage(value.id),
                },
                {
                  key: 'delete-and-report',
                  text: t('bottomModalDeleteAndReportButton'),
                  squared: true,
                  invertColor: true,
                  onPress: handleDeleteAndReportMessage(value.id),
                },
              ],
            }}
          />
        ))}
      </View>
    </Layout>
  );
};

export default CvTheque;