import React, { useState } from 'react';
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
    color: COLORS.BLACK,
    alignSelf: 'center',
    width: 50,
  },
  rightTextStyle: {
    color: COLORS.BLACK,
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

/**
 * This our custom slider with all styles needed.
 *
 * @param {number[]} values - Define the values of the slider.
 *                            This is an array with the min valiue first and the second value after.
 * @param {Function} onChange - Define the fuction when values change.
 * @param {number} minValue - Define the minimum value possible to select.
 * @param {number} maxValue - Define the maximum value possible to select.
 * @param {boolean} displayValues - Define if the values selected are displayed or not.
 *                                  By default it is display.
 */
const CustomMultiSlider = ({
  values,
  onChange,
  minValue = 0,
  maxValue = 10,
  displayValues = true,
}) => {
  const [minValueSelected, setMinValueSelected] = useState(values?.[0] || 0);
  const [maxValueSelected, setMaxValueSelected] = useState(values?.[1]);

  const handleChange = values => {
    setMinValueSelected(values[0]);
    setMaxValueSelected(values?.[1]);

    if (onChange) onChange(values);
  };

  return (
    <View style={styles.boxStyle}>
      {displayValues && (
        <Text style={styles.leftTextStyle}>
          {minValueSelected}
        </Text>
      )}
      <MultiSlider
        values={values}
        onValuesChange={handleChange}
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
      {displayValues && maxValueSelected !== null && maxValueSelected !== undefined && (
        <Text style={styles.rightTextStyle}>
          {maxValueSelected}
        </Text>
      )}
    </View>
  );
};

export default CustomMultiSlider;