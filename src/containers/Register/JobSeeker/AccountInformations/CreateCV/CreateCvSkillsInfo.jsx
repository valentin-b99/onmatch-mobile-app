import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';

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
  button: {
    marginTop: 20, 
    flexDirection: 'row',
  },
});

// TODO: add api for login
const CreateCvSkillsInfo = ({ navigation }) => {
  const [shouldShow, setShouldShow] = useState(false);
  const height = Dimensions.get('window').height;

  const { t } = useTranslation('createCvSkillsPage');


  const [info, setInfo] = useState({
    competences: '',
  });
  const [formationCard] = useState([{}]);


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
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields />
          { shouldShow ? (
            formationCard.map(key => {
              return (
                <FormationCard
                  key={key}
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
            // eslint-disable-next-line react/jsx-indent
            <ActivityIndicator style={{ top: height * 0.25 }}/>
          )
          }
          <CustomInput
            placeholder={t('placeholder.skills')}
            label={t('skills')}
            required
            value={info.competences}
            onChange={handleOnChange('compétences')}
            style={styles.input}
          />
          <View >
            <CustomButton onPress={() => setShouldShow(!shouldShow)} style={styles.button} invertColor={true}>
              {t('addSkills')}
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

export default CreateCvSkillsInfo;