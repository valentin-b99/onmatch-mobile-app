import React from 'react';
import { StyleSheet } from 'react-native';
import SelectBox from 'react-native-multi-selectbox';
import { SimpleLineIcons } from '@expo/vector-icons';
import { xorBy } from 'lodash';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  selectIcon: {
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  labelStyle: {
    color: COLORS.DARK_GREY,
    fontWeight: '400',
    fontSize: 14,
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    paddingTop: 3,
    paddingLeft: 5,
    paddingRight: 5,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  containerStyle: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    paddingLeft: 5,
    paddingRight: 15,
  },
  inputFilterContainerStyle: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    paddingLeft: 5,
    paddingRight: 10,
  },
  inputFilterStyle: {
    color: COLORS.BLUE_DARK,
  },
  optionContainerStyle: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    paddingLeft: 5,
    paddingRight: 10,
  },
  optionsLabelStyle: {
    color: COLORS.DARK_GREY,
  },
  listEmptyLabelStyle: {
    width: '100%',
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderBottomColor: COLORS.GREY_LIGHT,
    borderBottomWidth: 1,
    marginTop: -4,
    padding: 5,
  },
  multiOptionContainerStyle: {
    backgroundColor: COLORS.BLUE_DARK,
  },
});

/**
 * This is our custom picker (multiple value) with all style needed.
 *
 * @param {Function} t - Define the translate method.
 * @param {string} label - Define the text above the select.
 * @param {string} inputPlaceholder - Define the text in the input.
 * @param {object[]} options - Define all options list.
 *                             Data structure: {
 *                              id: "technical value of the option / should be unique and not null! / required",
 *                              item: "Text displayed for this option / required"
 *                             }
 * @param {string[]} selectedValues - Define the selected values of the picker.
 * @param {Function} onValueChange - Define the action when the selected value change.
 * @param {boolean} hideInputFilter - Define if there is an input filter.
 *                                    Default: false
 */
const CustomPickerMultiple = ({
  t,
  label,
  inputPlaceholder,
  options = [],
  selectedValues = [],
  onValueChange,
  hideInputFilter = false,
}) => {
  const handleOnSelect = item => {
    if (!onValueChange) return;

    onValueChange(xorBy(selectedValues, [item], 'id'));
  };

  return (
    <SelectBox
      isMulti
      label={label}
      inputPlaceholder={inputPlaceholder}
      options={options}
      selectedValues={selectedValues}
      onMultiSelect={handleOnSelect}
      onTapClose={handleOnSelect}
      hideInputFilter={hideInputFilter}
      selectIcon={<SimpleLineIcons name="arrow-down" size={12} color={COLORS.DARK_GREY} style={styles.selectIcon} />}
      listEmptyText={t('common:noResultFound')}
      labelStyle={styles.labelStyle}
      containerStyle={styles.containerStyle}
      inputFilterContainerStyle={styles.inputFilterContainerStyle}
      inputFilterStyle={styles.inputFilterStyle}
      optionContainerStyle={styles.optionContainerStyle}
      optionsLabelStyle={styles.optionsLabelStyle}
      listEmptyLabelStyle={styles.listEmptyLabelStyle}
      multiOptionContainerStyle={styles.multiOptionContainerStyle}
      searchInputProps={{ selectionColor: COLORS.BLUE_LIGHT, placeholderTextColor: COLORS.GREY_MIDDLE }}
      listOptionProps={{ nestedScrollEnabled: true }}
      arrowIconColor={COLORS.DARK_GREY}
      searchIconColor={COLORS.GREY_MIDDLE}
      toggleIconColor={COLORS.BLUE_LIGHT}
    />
  );
};

export default CustomPickerMultiple;
