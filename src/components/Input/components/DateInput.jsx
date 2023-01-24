import React, { useState } from 'react';
import { Text } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

import COLORS from 'constants/colors';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const DateInput = ({ value, onChange, t, defaultDate, placeholder, disabled }) => {
  const [open, setOpen] = useState(false);

  const handleConfirm = date => {
    setOpen(false);
    if (onChange) onChange(date);
  };

  return (
    <>
      <CustomTouchableOpacity onPress={() => setOpen(true)} disabled={disabled}>
        <Text
          style={[
            { fontWeight: '500', color: COLORS.BLACK },
            !value && { color: COLORS.GREY_MIDDLE },
            disabled && { color: COLORS.GREY_LIGHT_SHADE },
          ]}
        >
          {value
            ? moment(value).format(t('common:dateFormat.shortDateOnly'))
            : (placeholder ? placeholder : t('common:placeholder.dateFormat'))
          }
        </Text>
      </CustomTouchableOpacity>
      <DateTimePickerModal
        isVisible={open}
        date={value ?? defaultDate ?? new Date()}
        mode="date"
        locale="fr_FR" // TODO this better
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};

export default DateInput;