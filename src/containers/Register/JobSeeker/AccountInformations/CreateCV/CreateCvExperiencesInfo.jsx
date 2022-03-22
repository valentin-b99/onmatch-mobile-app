import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Dimensions, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import FormationCard from 'components/Card/FormationCard';
import CustomPicker from 'components/Picker/CustomPicker';
import Months from 'displayMonthAndYear/months';
import Years from 'displayMonthAndYear/years';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  input: {
    marginBottom: 30,
  },
  row: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: 30,
    justifyContent: 'space-around',
  },
  button: {
    marginTop: 20, 
    flexDirection: 'row',
  },
});

// TODO: add api for login
const CreateCvExperiencesInfo = ({ navigation }) => {
  const [shouldShow, setShouldShow] = useState(false);
  const height = Dimensions.get('window').height;
  const { t } = useTranslation('createCvExperiencesPage');


  const experiencesInfo = [
    'titleOfFormation',
    'company',
    'city',
  ];
  const [info, setInfo] = useState({
    monthsBegin: [],
    yearsBegin: [],
    monthsFinish: [],
    yearsFinish: [],
    fromMonthBegin: '',
    fromYearBegin: '',
    toMonthFinish: '',
    toYearFinish: '',
    description: '',
    ...experiencesInfo.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
  });
  const [formationCard] = useState([{}]);


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  
  const  onChangeMonthsBegin = selectedValues => {

    setInfo({ ...info, monthsBegin: selectedValues });
  };

  const  onChangeYearsBegin = selectedValues => {

    setInfo({ ...info, yearsBegin: selectedValues });
  };  
  const  onChangeMonthsFinish = selectedValues => {

    setInfo({ ...info, monthsFinish: selectedValues });
  };

  const  onChangeYearsFinish = selectedValues => {

    setInfo({ ...info, yearsFinish: selectedValues });
  };
  const handleSubmit = () => {
    // TODO upload

    navigation.navigate('JobSeeker/AccountInformations/CreateCV/CreateCvSkillsInfo');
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
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields />
          { shouldShow ? (
            formationCard.map(key => {
              return (
                <FormationCard
                  key={key}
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
            // eslint-disable-next-line react/jsx-indent
            <ActivityIndicator style={{ top: height * 0.25 }}/>
          )
          }
          {experiencesInfo.map(key => (
            <CustomInput
              key={key}
              placeholder={t(`createCvExperiencesPage:placeholder.${key}`)}
              label={t(`createCvExperiencesPage:${key}`)}
              value={info[key]}
              onChange={handleOnChange(key)}
              style={styles.input}
            />
          ))}
          <Text> Début </Text>
          <View style={styles.row}>
            <CustomPicker
              placeholder={t('months')}
              value={info.fromMonthBegin}
              options = {Months}
              selectedValue = {info.monthsBegin}
              onValueChange = {onChangeMonthsBegin}
              style = {styles.input}
            />
            <CustomPicker
              placeholder={t('years')}
              value={info.fromYearBegin}
              options = {Years}
              selectedValue = {info.yearsBegin}
              onValueChange = {onChangeYearsBegin}
              style = {styles.input}
            />
          </View>
          <Text> Fin</Text>
          <View style={styles.row}>
            <CustomPicker
              placeholder={t('months')}
              value={info.toMonthFinish}
              options = {Months}
              selectedValue = {info.monthsFinish}
              onValueChange = {onChangeMonthsFinish}
              style = {styles.input}
            />
            <CustomPicker
              placeholder={t('years')}
              value={info.toYearFinish}
              options = {Years}
              selectedValue = {info.yearsFinish}
              onValueChange = {onChangeYearsFinish}
              style = {styles.input}

            />
          </View>
          <View style={styles.input}>
            <CustomInput
              placeholder={t('placeholder.describe')}
              label={t('describe')}
              value={info.description}
              onChange={handleOnChange('description')}
            />
          </View>
          <View >
            <CustomButton onPress={() => setShouldShow(!shouldShow)} style={styles.button} invertColor={true}>
              {t('addExperiences')}
            </CustomButton>
            <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
              {t('common:next')}
            </CustomButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvExperiencesInfo;