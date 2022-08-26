import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Layout from '../../components/Layout/Layout';
import Header from '../../components/Header/Header';
import CustomButton from '../../components/Button/CustomButton';

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    height: '95%',
  },
  textBox: {
    display: 'flex',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  body: {
    marginBottom: 10,
  },
});

const ContactTake = ({ navigation }) => (
  <Layout containerStyle={styles.container}>
    <Header
      subtitle="Pré-entretien"
      helper="Appel vidéo."
    />
    <View style={styles.textBox}>
      <Text style={styles.title}>Merci d&apos;avoir effectué un pré-entretien vidéo.</Text>
      <Text style={styles.body}>
        Vous avez effectué un entretien vidéo. Celui-ci va être envoyé à un
        recruteur qui va pouvoir vous répondre dans le plus bref delais.
      </Text>
      <Text>Nous vous remercions de la confiance que vous appportez à OnMatch.</Text>
    </View>
    <CustomButton onPress={() => navigation.navigate('ApplicationListPage')}>
      Valider
    </CustomButton>

  </Layout>
);

export default ContactTake;