import React, { useState } from 'react';
import { Text, View, KeyboardAvoidingView } from 'react-native';

import COLORS from 'constants/colors';

import EmailInput from './components/EmailInput';
import PasswordInput from './components/PasswordInput';
import TextInput from './components/TextInput';
import NumericInput from './components/NumericInput';

import inputStyles from './inputStyles';

const INPUT_COMPONENT_MAPPING = {
  text: TextInput,
  email: EmailInput,
  password: PasswordInput,
  numeric: NumericInput,
};

/**
 * This is our input with all style needed. If you should add an input, use this one!
 *
 * See documentation here https://reactnative.dev/docs/textinput
 *
 * @param {string} type - Define the type of the input.
 *                        Choices: text (default) / email / password
 * @param {string} label - Define the label above the input.
 * @param {string} value - Define the value in the input.
 * @param {boolean} required - Define if the input is required and if we should display the star after the label.
 * @param {object} style - Define more style on the input if needed.
 * @param {object} containerStyle - Define more style on the input container if needed.
 * @param {string} error - Define if the input is in error mode & the error text.
 */
const CustomButtonFakeInput = ({
  label = '',
  value,
  required = false,
  style,
  containerStyle,
  error,
}) => {
  return (
    <KeyboardAvoidingView behavior="padding">
      <View style={containerStyle}>
        <View
          style={[
            inputStyles.boxInput,
            error && inputStyles.boxErrorInput,
            style,
          ]}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={[inputStyles.textInput]}>
              {label}
            </Text>
            {required && <Text style={{ color: COLORS.RED }}> *</Text>}
          </View>
          <Text style={{ fontWeight: 'bold' }}>{value}</Text>
        </View>
        {error && <Text style={inputStyles.errorInput}>{error}</Text>}
      </View>
    </KeyboardAvoidingView>
  );
};

export default CustomButtonFakeInput;