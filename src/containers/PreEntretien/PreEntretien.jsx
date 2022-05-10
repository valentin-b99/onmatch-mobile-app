import React from 'react';
import { Text, View, StyleSheet, Dimensions, ScrollView } from 'react-native';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import CustomButton from 'components/Button/CustomButton';
import COLORS from 'constants/colors';
import WINDOW from 'constants/window';
import Header from '../../components/Header/Header';


// TODO: translate

const PreEntretien = ({ navigation, route: { params: { offerId, companyName, title } } }) => {
  const container = useContainerDimensions();

  const handleBack = () => navigation.goBack();

  const styles = StyleSheet.create({
    container: {
      marginTop: WINDOW.height * 0.15,
    },
    title: {
      fontStyle: 'normal',
      fontWeight: 'bold',
      fontSize: 24,
      lineHeight: 36,
      color: COLORS.DARK_GREY,
    },
    content: {
      fontWeight: '600',
      fontSize: 14,
      lineHeight: 21,
      color: COLORS.DARK_GREY,
    },
    skip : {
      fontStyle: 'normal',
      fontWeight: '500',
      fontSize: 14,
      lineHeight: 21,
      color: COLORS.BLUE,
      marginTop: 20,
    },
    button : {
      width: 251,
    },
  });


  const handleStartInterview = () => {
    navigation.navigate('OfferPage', { id: offerId });
  };

  return (
    <Layout backButton type="wave" medium hideNavbar>
      <Header
        subtitle="Pré-entretien"
      />
      <ScrollView style={[styles.container, { height: container.heightFull }]} onLayout={container.handleOnLayout}>
        <View>
          <Text style={styles.title}>
            Pré-entretien vidéo
          </Text>
        </View>
        <View style={{ marginTop: 42 }}>
          <Text style={styles.content}>
            Vous avez likez la candidature d’
            {companyName}
            :
            {' '}
            {title}
            .
            Vous allez maintenant effectuer un pré-entretien vidéo afin de mettre toutes les chances de votre cotés.
            Répondez aux questions données par la recruteur d’
            {companyName}
            .
            {' '}
            Vous pouvez recommencer à tout moment
          </Text>
        </View>
        <View style={{ marginTop: 32, alignItems: 'center' }}>
          <CustomButton onPress={handleStartInterview} style={styles.button} >
            Commencer
          </CustomButton>
          <Text style={styles.skip} onPress={handleBack}>
            Passer le pré-entretien
          </Text>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default PreEntretien;