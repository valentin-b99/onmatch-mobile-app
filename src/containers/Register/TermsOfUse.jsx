import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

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

const TermsOfUse = () => {
  const { t } = useTranslation('termOfUsePage');
  const container = useContainerDimensions();

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
      scrollable
      small
    >
      <View style={{ height: container.heightWithTopElements }}>
        <Header helper={t('helper')} margin />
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