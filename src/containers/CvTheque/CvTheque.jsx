import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';
import Layout from '../../components/Layout/Layout';
import { useContainerDimensions } from '../../hooks/container';
import CustomRoundInput from '../../components/Input/CustomRoundInput';
import COLORS from '../../constants/colors';
import CVCard from './components/CVCard';
import { useStrapi } from '../../hooks/strapi';
import CustomScrollView from '../../components/ScrollView/CustomScrollView';
import CustomButton from '../../components/Button/CustomButton';
import CustomPicker from '../../components/Picker/CustomPicker';
import FilterOverlay from './FilterOverlay';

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

const FILTERS = [
  'asc',
  'desc',
];

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
];

const CvTheque = ({ navigation }) => {
  const { t } = useTranslation('cvThequePage');
  const { request, getUrl, getUser } = useStrapi();
  const [refreshing, setRefreshing] = useState(false);
  const [visible, setVisible] = useState(false);
  // const [picker, setPicker] = useState([]);
  const [info, setInfo] = useState({
    monthsBegin: [],
    yearsBegin: [],
    monthsFinish: [],
    yearsFinish: [],
    fromMonthBegin: '',
    fromYearBegin: '',
    toMonthFinish: '',
    toYearFinish: '',
    description: '',
  });
  const currentUser = getUser();
  const container = useContainerDimensions();

  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  //TODO
  // eslint-disable-next-line no-unused-vars
  const [cv, setCv] = useState([]);

  const getCvs = async () => {
    try {
      const result = await request('GET', `/recruiter/cvs?search=${search}`);
      setCv(result);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(() => {
    setLoading(true);
    getCvs();
    setLoading(false);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getCvs();
    setRefreshing(false);
  }, [search]);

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

  const handleOnChangeSelect = key => selectedValues => setInfo({ ...info, [key]: selectedValues });

  return (
    <Layout large avatar={getUrl(currentUser?.avatar[0]?.url)} scrollable loading={loading}>
      {visible && <FilterOverlay onExit={setVisible} />}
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
            Filtre
          </CustomButton>
          <CustomPicker
            placeholder="Filtrer par"
            value={info.toMonthFinish}
            options={FILTERS.map(filter => ({
              value: t(filter),
              label: t(filter),
            }))}
            selectedValue={info.monthsFinish}
            onValueChange={handleOnChangeSelect('monthsFinish')}
            style={{ width: 260 }}
          />
        </View>
        <CustomScrollView refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }>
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
        </CustomScrollView>
      </View>
    </Layout>
  );
};

export default CvTheque;