import React, { useState } from 'react';
import { Text } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const DateInput = ({ value, onChange, t }) => {
  const [open, setOpen] = useState(false);

  const handleConfirm = date => {
    if (onChange) onChange(date);
    setOpen(false);
  };

  return (
    <>
      <CustomTouchableOpacity onPress={() => setOpen(true)}>
        <Text style={{ fontWeight: 'bold' }}>
          {value && moment(value).format(t('common:dateFormat.shortDateOnly'))}
        </Text>
      </CustomTouchableOpacity>
      <DateTimePickerModal
        isVisible={open}
        date={value ?? new Date()}
        mode="date"
        locale="fr_FR" // TODO this better
        onConfirm={handleConfirm}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};

export default DateInput;