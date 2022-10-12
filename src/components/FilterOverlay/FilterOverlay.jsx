import React from 'react';
import { View, StyleSheet, useWindowDimensions, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';

import CustomScrollView from 'components/ScrollView/CustomScrollView';
import IconButton from 'components/Button/IconButton';
import CustomRoundInput from 'components/Input/CustomRoundInput';
import CustomButton from 'components/Button/CustomButton';
import FilterButton from './FilterButton';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    display: 'flex',
    backgroundColor: COLORS.WHITE,
    zIndex: 1,
    flexDirection: 'column',
    paddingVertical: 50,
  },
  topBar: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

const EXPERIENCES_DURATIONS = [
  'lessThanOneYear',
  'ontOutOfTwoYears',
  'threeOutOfFiveYears',
  'sixOutOfTenYears',
  'moreThanTenYears',
];

const WORK_DISTANCES = [
  5,
  15,
  30,
  50,
  100,
  'france',
];

const FilterOverlay = ({ onExit }) => {
  const window = useWindowDimensions();
  const { t } = useTranslation('cvThequePage');

  // TODO filter in api

  return (
    <View style={[styles.container, { height: window.height, width: window.width }]}>
      <View style={styles.topBar}>
        <CustomButton>
          {t('showResult')}
        </CustomButton>
        <IconButton onPress={() => onExit(false)} name="close" size="small" color={COLORS.DARK_GREY} />
      </View>
      <CustomScrollView>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ marginBottom: 15, fontWeight: 'bold' }}>{t('job')}</Text>
          <CustomRoundInput placeholder={t('placeholder.job')} />
        </View>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ marginBottom: 15, fontWeight: 'bold' }}>{t('city')}</Text>
          <CustomRoundInput placeholder={t('placeholder.city')} />
        </View>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <FilterButton
            title={t('distance')}
            options={WORK_DISTANCES.map(workDistance => t(`workDistances:${workDistance}`))}
          />
        </View>
        <FilterButton
          title={t('experienceYears')}
          options={EXPERIENCES_DURATIONS.map(experienceDuration => t(`experienceDurations:${experienceDuration}`))}
        />
      </CustomScrollView>
    </View>
  );
};

export default FilterOverlay;