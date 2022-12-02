import React, { useState } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { Entypo, Feather } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import Badge from './components/Badge';

const styles = StyleSheet.create({
  picker: {
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderColor: COLORS.BLUE_GREY,
    borderWidth: 0,
    borderBottomWidth: 2,

    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,

    elevation: 1,
  },
  placeholder: {
    color: COLORS.DARK_GREY,
  },
  dropDownContainer: {
    borderColor: COLORS.BLUE_GREY,
  },
  searchContainer: {
    borderBottomWidth: 0,
  },
  searchTextInput: {
    paddingHorizontal: 5,
    paddingVertical: 7,
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderColor: COLORS.BLUE_GREY,
    borderWidth: 0,
    borderBottomWidth: 2,
  },
  badgeStyleDisplayIconOnBadge: {
    paddingTop: 2,
    paddingBottom: 2,
  },
  viewContainer: {
    zIndex: 10,
  },
  androidContainer: {
    minHeight: 250,
  },
  androidContainerTop: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
});

const ArrowDownIconComponent = () => (
  <Entypo name="chevron-small-down" size={24} color={COLORS.DARK_GREY} />
);
const ArrowUpIconComponent = () => (
  <Entypo name="chevron-small-up" size={24} color={COLORS.DARK_GREY} />
);

const TickIconComponent = () => (
  <Feather name="check" size={24} color={COLORS.DARK_GREY} />
);

/**
 * This is our custom picker (single value) with all style needed.
 *
 * @param {object} style - Define more style if needed.
 * @param {boolean} displayIconOnBadge - Define if badge should display item icon.
 * @param {string} dropDownDirection - Define dropDownDirection.
 * @param {Function} onOpenChange - Define function when open changing.
 * @param {object} rest - Define all params of the DropDownPicker component
 * For DropDownPicker params, check this doc: https://hossein-zare.github.io/react-native-dropdown-picker-website/
 */
const CustomPicker = ({
  style,
  displayIconOnBadge,
  dropDownDirection,
  onOpenChange = () => {},
  ...rest
}) => {
  const [open, setOpen] = useState(false);

  const handleChangeOpen = value => {
    setOpen(value);
    onOpenChange(value);
  };

  return (
    <View style={[
      styles.viewContainer,
      Platform.OS === 'android' && open && styles.androidContainer,
      Platform.OS === 'android' && dropDownDirection === 'TOP' && styles.androidContainerTop,
    ]}>
      <DropDownPicker
        style={[styles.picker, style]}
        placeholderStyle={styles.placeholder}
        dropDownContainerStyle={styles.dropDownContainer}
        searchContainerStyle={styles.searchContainer}
        searchTextInputStyle={styles.searchTextInput}
        ArrowUpIconComponent={ArrowUpIconComponent}
        ArrowDownIconComponent={ArrowDownIconComponent}
        TickIconComponent={TickIconComponent}
        renderBadgeItem={props => <Badge {...props} displayIconOnBadge={displayIconOnBadge} />}
        badgeStyle={displayIconOnBadge && styles.badgeStyleDisplayIconOnBadge}
        open={open}
        setOpen={handleChangeOpen}
        closeOnBackPressed
        dropDownDirection={dropDownDirection}
        {...rest}
      />
    </View>
  );
};

export default CustomPicker;
