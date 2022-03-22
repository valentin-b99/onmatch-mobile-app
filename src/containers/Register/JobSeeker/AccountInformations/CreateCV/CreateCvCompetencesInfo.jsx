import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import FormationCard from 'components/Card/FormationCard';


const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  input: {
    marginBottom: 30,
  },
});

// TODO: add api for login
const CreateCvMandatoryInfo = ({ navigation }) => {
  const [shouldShow, setShouldShow] = useState(false);
  const height = Dimensions.get('window').height;


  const [info, setInfo] = useState({
    competences: '',
  });
  const [formationCard, setformationCard] = useState([{}]);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload

    alert('coming soon');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      navigation={navigation}
      backButton
      scrollable
    >
      <View>
        <Header subtitle="Créer un CV" helper="Informations nécessaires" />
        <View style={styles.container}>
          <RequiredFields />
          { shouldShow ? (
            formationCard.map((value, index) => {
              return (
                <FormationCard
                  key={index}
                  avatar="https://www.mecagine.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg"
                  entreprise="JavaScript"
                  longPressBottomModalProps={{
                    title: 'Que voulez-vous faire ?',
                    buttons: [{
                      text: 'Seulement supprimer cette candidature',
                      squared: true,
                      onPress: () => {setShouldShow(!shouldShow)},
                    }, {
                      text: 'Supprimer et signaler cette candidature',
                      invertColor: true,
                    }],
                  }
                  }
                />
              );
            })) : (
            <ActivityIndicator style={{ top: height * 0.25 }}/>
          )
          }
          <CustomInput
            placeholder="Java"
            label="Compétences"
            required
            value={info.competences}
            onChange={handleOnChange('compétences')}
            style={styles.input}
          />
          <View >
            <CustomButton onPress={() => setShouldShow(!shouldShow)} style={{ marginTop: 20, flexDirection: 'row' }} invertColor={true}>
              Sauvegarder
            </CustomButton>
            <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
              Suivant
            </CustomButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvMandatoryInfo;