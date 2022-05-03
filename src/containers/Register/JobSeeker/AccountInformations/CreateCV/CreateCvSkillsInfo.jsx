import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import SkillCard from 'components/Card/SkillCard';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { useStrapi } from '../../../../../hooks/strapi';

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
  const { t } = useTranslation('createCvSkillsPage');
  const { login } = useStrapi();

  const [skills, setSkills] = useState('');
  // TODO
  // eslint-disable-next-line no-unused-vars
  const [skillsCard, setSkillsCards] = useState(jobSeekerConnected.skillsV2);

  const handleOnChange = e => setSkills(e.nativeEvent.text);

  const handleSubmit = async () => {
    // TODO upload
    await login({ identifier: 'julien.l@gmail.com', password: '123456789' });
    navigation.navigate('HomePage');
  };

  return (
    <Layout
      type="wave"
      medium
      hideNavbar
      backButton
      scrollable
    >
      <View>
        <Header subtitle={t('subtitle')} helper={t('helper')}/>
        <View style={styles.container}>
          <RequiredFields t={t}/>
          {/*skillsCard.map(skill => (
            <SkillCard
              key={skill.id}
              img={skill.logo}
              title={t(`common:skills.${skill.name}`).replace('skills.', '')}
              subtitle={skill.detail && t(`common:skills.details.${skill.detail}`).replace('skills.details.', '')}
              longPressBottomModalProps={{
                title: t('whatDoYouWant'),
                buttons: [
                  {
                    text: t('onlyDelete'),
                    squared: true,
                    onPress: () => alert('coming soon'),
                  },
                  {
                    text: t('deleteAndSignal'),
                    invertColor: true,
                    onPress: () => alert('coming soon'),
                  },
                ],
              }}
            />
          ))*/}
          <CustomInput
            placeholder={t('placeholder.skills')}
            label={t('skills')}
            required
            value={skills}
            onChange={handleOnChange}
            style={styles.input}
          />
          <View>
            {/*<CustomButton onPress={() => alert('coming soon')} style={styles.button} invertColor>*/}
            {/*  {t('addSkills')}*/}
            {/*</CustomButton>*/}
            <CustomButton onPress={handleSubmit} style={{ marginTop: 20 }}>
              {t('subtitle')}
            </CustomButton>
          </View>
        </View>
      </View>
    </Layout>
  );
};

export default CreateCvSkillsInfo;