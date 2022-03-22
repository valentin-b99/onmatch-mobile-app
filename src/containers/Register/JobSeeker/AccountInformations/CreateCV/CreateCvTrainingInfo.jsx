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
  row: {
    flexDirection: 'row',
    width: '100%',
  },
});

// TODO: add api for login
const CreateCvMandatoryInfo = ({ navigation }) => {
  const [shouldShow, setShouldShow] = useState(false);
  const height = Dimensions.get('window').height;


  const [info, setInfo] = useState({
    titleOfFormation: '',
    city: '',
    fromMonthBegin: '',
    fromYearBegin: '',
    toMonthFinish: '',
    toYearFinish: '',
    company: '',
    description: '',
  });
  const [formationCard, setformationCard] = useState([{}]);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleSubmit = () => {
    // TODO upload

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvCompetencesInfo');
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
                  entreprise="Thales"
                  poste="Développeur"
                  city= "Marseille"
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
            placeholder="Front-End"
            label="Nom du poste"
            required
            value={info.titleOfFormation}
            onChange={handleOnChange('titleOfFormation')}
            style={styles.input}
          />
          <CustomInput
            placeholder="Thales"
            label="Entreprise"
            required
            value={info.company}
            onChange={handleOnChange('company')}
            style={styles.input}
          />
          <CustomInput
            placeholder="Marseille"
            label="Ville"
            required
            value={info.city}
            onChange={handleOnChange('city')}
            style={styles.input}
          />
          <View style={styles.input}>
            <CustomInput
              placeholder="Janvier"
              label="Mois"
              required
              value={info.fromMonthBegin}
              onChange={handleOnChange('fromMonthBegin')}
            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder="2000"
              label="Année"
              required
              value={info.fromYearBegin}
              onChange={handleOnChange('fromYearBegin')}
            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder="Janvier"
              label="Mois"
              required
              value={info.toMonthFinish}
              onChange={handleOnChange('toMonthFinish')}
            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder="2000"
              label="Année"
              required
              value={info.toYearFinish}
              onChange={handleOnChange('toMonthFinish')}
            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder="Aa"
              label="Description"
              value={info.description}
              onChange={handleOnChange('description')}
            />
          </View>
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