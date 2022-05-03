import React from 'react';
import { Text, View, StyleSheet, Dimensions } from 'react-native';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import CustomButton from 'components/Button/CustomButton';
import COLORS from 'constants/colors';

// TODO: translate

const PreEntretien = ({ navigation, route: { params: { cardId } } }) => {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  const container = useContainerDimensions();
  const companyName = 'AVISTO';
  const offerDescription = 'Developpeur web full stack';

  const handleBack = () => navigation.goBack();

  const textPos = {
    position: 'absolute',
    justifyContent: 'center',
    top: windowHeight * 0.15,
    left: windowWidth * 0.08,
  };

  const styles = StyleSheet.create({
    container: {
      marginTop: windowHeight * 0.2,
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
    navigation.navigate('OfferPage', { id: cardId });
  };

  return (
    <Layout backButton type="wave" medium hideNavbar>
      <View style={textPos}>
        <Text
          style={{
            fontSize: 50,
            fontWeight: 'bold',
            color: COLORS.WHITE,
          }}
        >
          OnMatch.
        </Text>
        <Text
          style={{
            fontSize: 36,
            fontWeight: 'bold',
            color: COLORS.WHITE_07,
          }}
        >
          Pré-entretien
        </Text>
      </View>
      <View style={[styles.container, { height: container.heightFull }]}>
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
            {offerDescription}
            .
            Vous allez maintenant effectuer un pré-entretien vidéo afin de mettre toutes les chances de votre cotés.
            Répondez aux questions données par la recruteur d’
            {companyName}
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
      </View>
    </Layout>
  );
};

export default PreEntretien;