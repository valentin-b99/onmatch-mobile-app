import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import jobSeekerConnected from 'mockData/jobSeekerConnected';
import COLORS from 'constants/colors';
import Layout from '../../components/Layout/Layout';
import OfferCard from '../../components/Card/OfferCard';
import CustomRoundInput from '../../components/Input/CustomRoundInput';
import { useContainerDimensions } from '../../hooks/container';


const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  title: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: 'bold',
    fontSize: 33,
    marginBottom: 20,
  },
  searchBar: {
    marginBottom: 20,
  },
});

const Candidature = () => {
  const container = useContainerDimensions();

  const [search, setSearch] = useState('');
  const [offerCard, setOfferCard] = useState([{}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}]);

  return (
    <Layout large avatar={jobSeekerConnected.avatar} backButton scrollable>
      <View style={[styles.container, { height: container.height }]}>
        <Text style={styles.title}>Mes candidatures</Text>
        <CustomRoundInput
          placeholder="Rechercher une candidature"
          value={search}
          onChangeText={text => setSearch(text)}
          style={styles.searchBar}/>
        {offerCard.map((value, index) => (
          <OfferCard
            key={index}
            title="test"
            logo={jobSeekerConnected.avatar}
            status="waiting"
            onPress={() => alert(search)}
            longPressBottomModalProps={{
              title: 'Que voulez-vous faire ?',
              buttons: [{
                text: 'Seulement supprimer cette candidature',
                squared: true,
              }, {
                text: 'Supprimer et signaler cette candidature',
                invertColor: true,
              }],
            }
            }/>
        ))}
      </View>
    </Layout>
  );
};

export default Candidature;