import React from 'react';
import { View, StyleSheet } from 'react-native';

import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  text: {
    marginTop: WINDOW.height * 0.15,
  },
});

const TermsOfUse = ({ navigation }) => {
  const container = useContainerDimensions();

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton
      scrollable
    >
      <View style={{ height: container.heightWithTopElements }}>
        <Header helper="Nos conditions générales d'utilisation" margin />
        <View style={styles.text}>
          <TitleText>
            Coming soon
          </TitleText>
          <HelperText>
            Coming soon
          </HelperText>
        </View>
      </View>
    </Layout>
  );
};

export default TermsOfUse;