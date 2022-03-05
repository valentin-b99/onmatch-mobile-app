import React, { useState } from 'react';
import { Text, View } from 'react-native';

import COLORS from 'constants/colors';
import inputStyles from './inputStyles';
import EmailInput from './components/EmailInput';
import PasswordInput from './components/PasswordInput';
import NormalInput from './components/NormalInput';

// mode: "" = normal, "email" = input pour email, "password" = input pour mot de passe
const CustomInput = ({ value, onChange, title = '', placeholder = '', mode = '', style = null, mandatory = false }) => {
  const [selected, setSelected] = useState(false);
  //TODO: faire le setWrong
  const [wrong, setWrong] = useState(false);
  let inputMode;

  if (mode === 'email') {
    inputMode = <EmailInput value={value} onChange={onChange} placeholder={placeholder} setSelected={setSelected}/>;
  } else if (mode === 'password') {
    inputMode = <PasswordInput value={value} onChange={onChange} placeholder={placeholder} setSelected={setSelected}/>;
  } else {
    inputMode = <NormalInput value={value} onChange={onChange} placeholder={placeholder} setSelected={setSelected}/>;
  }

  return (
    <View>
      <View
        style={[
          inputStyles.boxInput,
          selected && inputStyles.boxSelectedInput,
          wrong && inputStyles.boxWrongInput, style,
        ]}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={[inputStyles.textInput, selected && inputStyles.textSelectedInput]}>{title}</Text>
          {mandatory && <Text style={{ color: COLORS.RED }}> *</Text>}
        </View>
        {inputMode}
      </View>
      {wrong && <Text style={inputStyles.wrongInput}>Ce champ est obligatoire</Text>}
    </View>
  );
};

export default CustomInput;