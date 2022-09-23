import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';

import Layout from 'components/Layout/Layout';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';
import CustomButton from 'components/Button/CustomButton';
import CustomPicker from 'components/Picker/CustomPicker';
import CVCard from 'components/Card/CVCard';
import FilterOverlay from 'components/FilterOverlay/FilterOverlay';

import { useContainerDimensions } from 'hooks/container';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';
import ErrorModal from '../../components/Modal/ErrorModal';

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

const CvTheque = ({ navigation }) => {
  const { t } = useTranslation('cvThequePage');

  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cvInformations, setCvInformations] = useState([]);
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

  const container = useContainerDimensions();
  const { find, getUrl, getUser } = useStrapi();
  const [error, setError] = useState([{}, false]);
  const currentUser = getUser();

  const getCvs = async () => {
    try {
      const result = await find('/recruiter/cvs', { search });
      setCvInformations(result);
    } catch (e) {
      setError(e);
    }
  };

  useEffect(() => {
    onRefresh();
  }, []);

  const onRefresh = useCallback(async () => {
    setLoading(true);
    await getCvs();
    setLoading(false);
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
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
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
            {t('filter')}
          </CustomButton>
          <CustomPicker
            placeholder={t('filterBy')}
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
            refreshing={loading}
            onRefresh={onRefresh}
          />
        }>
          {cvInformations.map(cvInformation => (
            <CVCard
              key={cvInformation.id}
              firstName={cvInformation.firstName}
              lastName={cvInformation.lastName}
              avatar={cvInformation.avatar}
              profession={cvInformation.title}
              skills={cvInformation.skills}
              onPress={() => navigation.navigate('CvPage', { id: cvInformation.id, me: false })}
              longPressBottomModalProps={{
                title: t('bottomModalTitle'),
                buttons: [
                  {
                    key: 'delete',
                    text: t('bottomModalDeleteButton'),
                    squared: true,
                    onPress: handleDeleteMessage(cvInformation.id),
                  },
                  {
                    key: 'delete-and-report',
                    text: t('bottomModalDeleteAndReportButton'),
                    squared: true,
                    invertColor: true,
                    onPress: handleDeleteAndReportMessage(cvInformation.id),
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