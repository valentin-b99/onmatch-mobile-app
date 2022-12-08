import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  text: {
    marginTop: WINDOW.height * 0.12,
  },
});

const TermsOfUse = () => {
  const { t } = useTranslation('termOfUsePage');

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
      scrollable
      small
    >
      <View style={{ marginBottom: 20 }}>
        <Header helper={t('helper')} margin />
        <View style={styles.text}>
          {[...Array(19).keys()].map(i => (
            <View key={i} style={{ marginTop: 20 }}>
              <TitleText>
                {i + 1}
                .&nbsp;
                {t(`parts.${i}.title`)}
              </TitleText>
              <HelperText>
                {t(`parts.${i}.content`)}
              </HelperText>
            </View>
          ))}
        </View>
      </View>
    </Layout>
  );
};

export default TermsOfUse;