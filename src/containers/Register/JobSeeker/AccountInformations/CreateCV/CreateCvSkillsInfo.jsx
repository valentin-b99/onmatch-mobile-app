import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import SkillCard from 'components/Card/SkillCard';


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
  const height = WINDOW.height;

  const { t } = useTranslation('createCvSkillsPage');


  const [info, setInfo] = useState({
    competences: '',
  });
  const [experienceCard] = useState([{}]);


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
            experienceCard.map(key => {
              return (
                <SkillCard
                  key={key}
                  img="https://www.mecagine.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg"
                  title="JavaScript"
                  longPressBottomModalProps={{
                    title: t('whatDoYouWant'),
                    buttons: [{
                      text: t('onlyDelete'),
                      squared: true,
                      onPress: () => {setShouldShow(!shouldShow)},
                    }, {
                      text: t('deleteAndSignal'),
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