import { StyleSheet } from 'react-native';

import COLORS from 'constants/colors';


const inputStyles = StyleSheet.create({
  boxInput: {
    display: 'flex',
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 7,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.BLUE_GREY,
    color: COLORS.DARK_GREY,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,

    elevation: 1,
  },
  boxSelectedInput: {
    borderBottomColor: COLORS.BLUE,
  },
  textSelectedInput: {
    color: COLORS.BLUE,
  },
  boxErrorInput: {
    borderBottomColor: COLORS.RED,
    borderColor: COLORS.RED,
    borderWidth: 1,
    borderBottomWidth: 1,
  },
  textInput: {
    color: COLORS.DARK_GREY,
    marginBottom: 7,
  },
  inputInput: {
    fontWeight: '600',
    textAlignVertical: 'top',
    width: '100%',
  },
  errorInput: {
    color: COLORS.RED,
    fontSize: 12,
    marginTop: 1,
    marginBottom: 5,
  },
  disabledInput: {
    backgroundColor: COLORS.GREY_LIGHT,
  },
  textDisabledInput: {
    color: COLORS.GREY_MIDDLE,
  },
});

export default inputStyles;