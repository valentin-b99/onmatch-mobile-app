import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';

import Layout from 'components/Layout/Layout';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomScrollView from 'components/ScrollView/CustomScrollView';
import CustomButton from 'components/Button/CustomButton';
import CustomPicker from 'components/Picker/CustomPicker';
import CVCard from 'components/CVCard';
import FilterOverlay from 'containers/CvTheque/components/FilterOverlay';

import { useContainerDimensions } from 'hooks/container';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';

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
  const { find, getFileUrl, getUser } = useStrapi();
  const container = useContainerDimensions();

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
  const currentUser = getUser();

  const getCvs = async () => {
    try {
      const result = await find('/recruiter/cvs', { search });
      setCvInformations(result);
    } catch (e) {
      console.error(e);
      alert('An error occured');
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
    <Layout large avatar={getFileUrl(currentUser?.avatar, 'avatar')} scrollable loading={loading}>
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