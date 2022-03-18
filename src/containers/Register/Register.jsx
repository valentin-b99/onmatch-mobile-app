import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomSwitch from 'components/Checkbox/CustomSwitch';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  inputBox: {
    marginBottom: 50,
    marginTop: 70,
  },
  textBox: {
    marginBottom: 20,
  },
  textStyle: {
    color: COLORS.BLUE,
    marginTop: 5,
    alignSelf: 'flex-end',
  },
  cguBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    maxWidth: '100%',
    flexWrap: 'wrap',
  },
  cguTextStyle: {
    color: COLORS.DARK_GREY,
    fontSize: 13,
  },
  cguStyle: {
    color: COLORS.BLUE,
    textDecorationLine: 'underline',
    fontSize: 13,
  },
  switch: {
    marginTop: 20,
  },
});

// TODO: add api for login
const Register = ({ navigation }) => {
  const container = useContainerDimensions();

  const [recruiter, setRecruiter] = useState(false);

  const handleRegister = () => {
    // todo register

    navigation.navigate('ConfirmEmailPage');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      scrollable
      backButton
    >
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <Header subtitle="Bienvenue" margin />
        <View>
          <View style={styles.inputBox}>
            <CustomInput
              placeholder="julien.exemple@hotmail.com"
              style={{ marginBottom: 30 }}
              label="Email"
            />
            <CustomInput
              placeholder="************"
              type="password"
              label="Mot de passe"
            />
            <CustomSwitch
              title="Je suis recruteur"
              checked={recruiter}
              onPress={() => setRecruiter(!recruiter)}
              style={styles.switch}
              textStyle={{ color: COLORS.DARK_GREY }}
            />
          </View>
          <View style={styles.textBox}>
            <View style={styles.cguBox}>
              <Text style={styles.cguTextStyle}>
                En cliquant sur “S’enregistrer” vous acceptez les&nbsp;
              </Text>
              <CustomTouchableOpacity onPress={() => navigation.navigate('TermsOfUsePage')}>
                <Text style={styles.cguStyle}>conditions générales d&apos;utilisation</Text>
              </CustomTouchableOpacity>
              <Text style={styles.cguTextStyle}>
                &nbsp;d&apos;OnMatch.
              </Text>
            </View>
            <CustomButton text="S'enregistrer" onPress={handleRegister} />
            <CustomTouchableOpacity onPress={() => navigation.navigate('LoginPage')}>
              <Text style={[styles.textStyle, { alignSelf: 'center', marginTop: 15 }]}>
                J&apos;ai déjà un compte
              </Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default Register;