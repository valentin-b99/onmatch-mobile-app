import React, { useState } from 'react';
import { Text, View } from 'react-native';

import COLORS from 'constants/colors';

import EmailInput from './components/EmailInput';
import PasswordInput from './components/PasswordInput';
import TextInput from './components/TextInput';
import NumericInput from './components/NumericInput';
import DateInput from './components/DateInput';

import inputStyles from './inputStyles';

const INPUT_COMPONENT_MAPPING = {
  text: TextInput,
  email: EmailInput,
  password: PasswordInput,
  numeric: NumericInput,
  date: DateInput,
};

/**
 * This is our input with all style needed. If you should add an input, use this one!
 *
 * See documentation here https://reactnative.dev/docs/textinput
 *
 * @param {string} type - Define the type of the input.
 *                        Choices: text (default) / email / password / numeric / date
 * @param {string} label - Define the label above the input.
 * @param {string} placeholder - Define the placeholder of the input.
 * @param {string} value - Define the value in the input.
 * @param {Function} onChange - Define the function when the input value is changed.
 * @param {boolean} required - Define if the input is required and if we should display the star after the label.
 * @param {object} style - Define more style on the input if needed.
 * @param {object} containerStyle - Define more style on the input container if needed.
 * @param {string} error - Define if the input is in error mode & the error text.
 * @param {boolean} multiline - Define if the text input can accept multiple lines.
 *                              Available only with the type "text".
 * @param {number} numberOfLines - Define the number of lines of the input.
 *                                 Default: 4
 *                                 Available only with the type "text" and multiline "true"
 * @param {Function} t - Define the translate method (required for type "date").
 * @param {string} autoCapitalize - Define if you want auto capitalize on the text input
 * @param {string} autoCompleteType - Define if you want auto completeType on the text input
 * @param {string} textContentType - Define the text content type of the text input
 * @param {string} keyboardType - Define the keyboard type of the text input
 * @param {string} actionIconName - Used for the text type; Define the icon name
 * @param {string} actionIconColor - Used for the text type; Define the icon color
 * @param {string} handleOnPressActionIcon - Used for the text type; Define the action of the icon button
 * @param {number} maxLength - Used to limit text length
 * @param {Date} defaultDate - Define default date for date input type
 * @param {boolean} disabled - Define if the input is disabled
 */
const CustomInput = ({
  type = 'text',
  label = '',
  placeholder = '',
  value,
  onChange,
  required = false,
  style,
  containerStyle,
  error,
  multiline = false,
  numberOfLines,
  t,
  autoCapitalize = 'sentences',
  autoCompleteType = 'off',
  textContentType = 'none',
  keyboardType = 'default',
  actionIconName,
  actionIconColor,
  handleOnPressActionIcon,
  maxLength,
  defaultDate,
  disabled,
}) => {
  const [selected, setSelected] = useState(false);
  const [reqError, setReqError] = useState(false);
  const InputComponent = INPUT_COMPONENT_MAPPING[type] || TextInput;

  const handleChange = e => {
    setReqError(required && type !== 'date' && !e.nativeEvent.text);

    if (onChange) onChange(e);
  };

  const handleFocus = () => setSelected(true);

  const handleBlur = () => {
    setSelected(false);
    setReqError(required && !value);
  };

  return (
    <View>
      <View style={containerStyle}>
        <View
          style={[
            inputStyles.boxInput,
            selected && inputStyles.boxSelectedInput,
            (error || reqError) && inputStyles.boxErrorInput,
            disabled && inputStyles.disabledInput,
            style,
          ]}
        >
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={[
                inputStyles.textInput,
                selected && inputStyles.textSelectedInput,
                disabled && inputStyles.textDisabledInput,
              ]}
            >
              {label}
            </Text>
            {required && <Text style={{ color: COLORS.RED }}> *</Text>}
          </View>
          <InputComponent
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            handleFocus={handleFocus}
            handleBlur={handleBlur}
            multiline={type === 'text' && multiline}
            numberOfLines={type === 'text' && numberOfLines}
            autoCapitalize={autoCapitalize}
            autoCompleteType={autoCompleteType}
            textContentType={textContentType}
            keyboardType={keyboardType}
            actionIconName={actionIconName}
            actionIconColor={actionIconColor}
            handleOnPressActionIcon={handleOnPressActionIcon}
            maxLength={maxLength}
            defaultDate={defaultDate}
            disabled={disabled}
            t={t}
          />
        </View>
        {!error && reqError && <Text style={inputStyles.errorInput}>{t('common:thisFieldIsRequired')}</Text>}
        {error && <Text style={inputStyles.errorInput}>{error}</Text>}
      </View>
    </View>
  );
};

export default CustomInput;