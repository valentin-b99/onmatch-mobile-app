import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { StyleSheet,ScrollView, Text, View } from 'react-native';

import i18n from 'i18n-js';
import COLORS from 'constants/colors';
import CustomButton from '../../components/Buttons/CustomButton';
import OvalTopBar from '../../components/OvalTopBar';

import CustomTextInput from '../../components/TextInput/CustomTextInput';

const Register = ({ navigation }) => {
  const [email, setEmail] = useState({ value: '', error: '' });
  const [password, setPassword] = useState({ value: '', error: '' });
  const [confirmPassword, setConfirmPassword] = useState({ value: '', error: '' });
  const [agreeColor, setAgreeColor] = useState(null);

  const onTickAgreePress = async () => {
    if (agreeColor === COLORS.WHITE) {
      setAgreeColor(COLORS.BLUE);
    } else {
      setAgreeColor(COLORS.WHITE);
    }
  };

  const tickStyle = {
    agree: {
      height: 22,
      width: 22,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: COLORS.BLACK,
      backgroundColor: agreeColor,
    },
  };

  const onNavigationPress = async () => {
    navigation.navigate('Welcome');
  };

  const alreadyHaveAccountPress = async () => {
    navigation.navigate('Login');
  };

  const onRegisterPress = async () => {
    navigation.navigate('WhoAreYou');
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <OvalTopBar text={i18n.t('register')} onPress={onNavigationPress} />
        <View style={styles.inputViews}>
          <CustomTextInput
            style={styles.inputView}
            value={email}
            onChangeText={text => setEmail({ value: text, error: '' })}
            placeholder={i18n.t('email')}
            email={true}
          />
          <CustomTextInput
            style={styles.inputView}
            value={password}
            onChangeText={text => setPassword({ value: text, error: '' })}
            placeholder={i18n.t('password')}
            password={true}
          />
          <CustomTextInput
            style={styles.inputView}
            value={confirmPassword}
            onChangeText={text => setConfirmPassword({ value: text, error: '' })}
            placeholder={i18n.t('confirmPassword')}
            done
            password={true}
          />
        </View>
        <View style={styles.buttonView}>
          <CustomButton
            text={i18n.t('register')}
            marginBottom="8%"
            onPress={onRegisterPress}
          />
          <View style={styles.row}>
            <TouchableOpacity style={tickStyle.agree} onPress={onTickAgreePress} />
            <Text
              style={{ color: COLORS.BLACK, height: 20, marginLeft: 20, marginTop: 3, fontSize: 13 }}
            >
              {i18n.t('conditionAccept')}
            </Text>
          </View>
          <CustomButton
            backgroundColor={COLORS.TRANSPARENT}
            color={COLORS.BLUE}
            text={i18n.t('haveAccount')}
            fontSize={13}
            onPress={alreadyHaveAccountPress}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  inputViews: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '30%',
  },

  inputView: {
    alignSelf: 'stretch',
    backgroundColor: COLORS.GREY_LIGHT_SHADE,
    padding: 15,
    marginLeft: '10%',
    borderBottomColor: COLORS.BLUE,
    marginRight: '10%',
    borderBottomWidth: 1,
    marginTop: '7%',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },

  buttonView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '15%',
  },

  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: '8%',
  },
});

export default Register;
