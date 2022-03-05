import React from 'react';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

const styles = StyleSheet.create({
  selectedStyle: {
    backgroundColor: COLORS.BLUE_LIGHT,
    height: 7,
  },
  unselectedStyle: {
    backgroundColor: COLORS.BLUE_GREY,
    height: 5,
  },
  markedStyle: {
    top: 2,
    height: 16,
    width: 16,
    backgroundColor: COLORS.BLUE_LIGHT,
    borderColor: COLORS.BLUE_LIGHT,
  },
  containerStyle: {
    height: 40,
  },
  leftTextStyle: {
    color: COLORS.WHITE,
    alignSelf: 'center',
    width: 50,
  },
  rightTextStyle: {
    color: COLORS.WHITE,
    alignSelf: 'center',
    width: 50,
    textAlign: 'right',
  },
  boxStyle: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-between',
  },
});

const CustomMultiSlider = ({
  values,
  onValuesChange,
  minValue = 0,
  maxValue = 10,
  showLeftValue = '',
  showRightValue = '',
}) => (
  <View style={styles.boxStyle}>
    <Text style={styles.leftTextStyle}>
      {showLeftValue}
    </Text>
    <MultiSlider
      values={values}
      onValuesChange={onValuesChange}
      selectedStyle={styles.selectedStyle}
      unselectedStyle={styles.unselectedStyle}
      markerStyle={styles.markedStyle}
      min={minValue}
      max={maxValue}
      step={1}
      allowOverlap
      snapped
      sliderLength={WINDOW.width * 0.6}
      containerStyle={styles.containerStyle}
      touchDimensions={{
        height: 40,
        width: 40,
        borderRadius: 20,
        slipDisplacement: 40,
      }}
    />
    <Text style={styles.rightTextStyle}>
      {showRightValue}
    </Text>
  </View>
);

export default CustomMultiSlider;