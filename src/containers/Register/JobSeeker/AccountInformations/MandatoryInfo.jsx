import React, { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomCheckbox from 'components/Checkbox/CustomCheckbox';
import CustomButton from 'components/Button/CustomButton';
import CustomMultiSlider from 'components/Slider/CustomSlider';


const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    marginBottom: 20,
  },
  title: {
    color: COLORS.DARK_GREY,
    fontWeight: 'bold',
    fontSize: 17,
    marginVertical: 10,
  },
  subtitle: {
    color: COLORS.GREY_08,
    fontSize: 15,
    marginBottom: 5,
  },
});

const MandatoryInfo = ({ navigation }) => {
  const typeOfJobsDesired = {
    fullTime: 'Temps plein',
    partTime: 'Temps partiel',
    permanentContract: 'CDI',
    fixedTermContract: 'CDD',
    interim: 'Intérim',
    independant: 'Indépendant / freelance',
    civicService: 'Service civique',
    alternant: 'Alternance',
    internship: 'Stage',
  };

  const hoursPeriod = {
    mondayToFriday: 'Du Lundi au Vendredi',
    weekendAvailable: 'Disponible le weekend',
    weekendOnly: 'Week-end uniquement',
  };

  const hoursOther = {
    holidays: 'Travail les jours fériés',
    overtime: 'Heures supplémentaires',
  };

  const hoursRolling = {
    periodEightHours: 'Période de travail de 8 heures',
    periodeTenHours: 'Période de travail de 10 heures',
    periodeTwelveHours: 'Période de travail de 12 heures',
    dayWork: 'Travail en journée',
    nightWork: 'Travail de nuit',
    flexibleHours: 'Horaires aménageables',
  };

  const [info, setInfo] = useState({
    ...Object.keys(typeOfJobsDesired).reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...Object.keys(hoursPeriod).reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...Object.keys(hoursOther).reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    ...Object.keys(hoursRolling).reduce((acc, k) => ({ ...acc, [k]: false }), {}),

    salary: [15000, 30000],
  });

  const handleChangeCheckbox = key => () =>
    setInfo({
      ...info,
      [key]: !info[key],
    });

  const handleChangeSlider = key => values =>
    setInfo({
      ...info,
      [key]: values,
    });

  const handleSubmit = () => {
    // TODO submit

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/ChoicePage');
  };

  return (
    <Layout
      type="wave"
      hideNavbar
      navigation={navigation}
      scrollable
    >
      <Header subtitle="Informations nécessaires" helper="Que recherchez vous ?" margin />
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Types d&apos;emploi souhaités</Text>
          {Object.entries(typeOfJobsDesired).map(([key, title]) => (
            <CustomCheckbox
              key={key}
              title={title}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
        </View>
        <View>
          <Text style={styles.title}>Horaires de travail souhaiteés</Text>
          <Text style={styles.subtitle}>Périodes</Text>
          {Object.entries(hoursPeriod).map(([key, title]) => (
            <CustomCheckbox
              key={key}
              title={title}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
          <Text style={styles.subtitle}>Autre</Text>
          {Object.entries(hoursOther).map(([key, title]) => (
            <CustomCheckbox
              key={key}
              title={title}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
          <Text style={styles.subtitle}>Roulements</Text>
          {Object.entries(hoursRolling).map(([key, title]) => (
            <CustomCheckbox
              key={key}
              title={title}
              checked={info[key]}
              onPress={handleChangeCheckbox(key)}
            />
          ))}
        </View>
        <View>
          <Text style={styles.title}>Salaire annuel souhaités</Text>
          <Text style={styles.subtitle}>Brut en Euro (€)</Text>
          <CustomMultiSlider
            onChange={handleChangeSlider('salary')}
            values={info.salary}
            minValue={15000}
            maxValue={100000}
            displayValues
            displayValuesFormat="abbreviateNumber"
            displaySuffixValues="€"
          />
        </View>
        <CustomButton onPress={handleSubmit} style={{ marginTop: 30 }}>
          Continuer
        </CustomButton>
      </View>
    </Layout>
  );
};

export default MandatoryInfo;