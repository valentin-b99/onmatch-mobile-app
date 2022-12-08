import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, StyleSheet, Text, View, Alert } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';
import CustomButton from 'components/Button/CustomButton';
import CVCard from 'components/Card/CVCard';
import FilterOverlay from 'components/FilterOverlay/FilterOverlay';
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
    marginBottom: 5,
  },
});

const CvTheque = ({ navigation }) => {
  const { t } = useTranslation('cvThequePage');
  const { find, getFileUrl, getUser } = useStrapi();
  const container = useContainerDimensions();
  const currentUser = getUser();

  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [cvInformations, setCvInformations] = useState([]);

  const getCvs = async () => {
    try {
      const result = await find('/recruiters/cvs', { search });
      setCvInformations(result);
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getCvs.title'), t('error.getCvs.message'));
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getCvs();
    setRefreshing(false);
  }, [search]);

  useEffect(async () => {
    await getCvs();
    setLoading(false);
  }, [search]);

  return (
    <Layout small avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')} scrollable loading={loading}>
      {visible && <FilterOverlay onExit={() => setVisible(false)} />}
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
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <CustomButton style={{ height: 50 }} onPress={() => setVisible(true)} invertColor>
            {t('filter')}
          </CustomButton>
        </View>
        <CustomScrollView refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }>
          {cvInformations.length === 0 ? (
            <View style={{ position: 'relative', top: '60%', display: 'flex', alignItems: 'center' }}>
              <View>
                <NoCardFound />
              </View>
              <Text style={{ textAlign: 'center', marginTop: '10%', fontSize: 20 }}>{t('noCVAvailable')}</Text>
            </View>
          ) : (
            <View>
              {cvInformations.map(cvInformation => (
                <CVCard
                  key={cvInformation.userInformation.id}
                  firstName={cvInformation.userInformation.firstName}
                  lastName={cvInformation.userInformation.lastName}
                  avatar={cvInformation.userInformation.avatar}
                  title={cvInformation.userInformation.title}
                  skills={cvInformation.userSkills.map(us => us.skill)}
                  onPress={() => navigation.navigate('CvPage', { userId: cvInformation.id })}
                />
              ))}
            </View>
          )}
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default CvTheque;