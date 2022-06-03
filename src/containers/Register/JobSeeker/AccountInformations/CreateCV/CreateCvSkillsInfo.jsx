import React, { useState, useEffect } from 'react';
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
import CustomPickerMultiple from '../../../../../components/Picker/CustomPickerMultiple';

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
const DIPLOMAS = [
  {
    id: 'BAC + 1',
    label: 'BAC + 1',
  },
  {
    id: 'BTS',
    label: 'BTS',
  },
  {
    id: 'BAC + 5',
    label: 'BAC + 5',
  },
];

// TODO: add api for login
const CreateCvSkillsInfo = ({ navigation }) => {
  const { t } = useTranslation('createCvSkillsPage');
  const { login, find, request, create } = useStrapi();

  const [skills, setSkills] = useState(null);
  const [mySkills, setMySkills] = useState([]);
  // TODO
  // eslint-disable-next-line no-unused-vars
  const [skillsCard, setSkillsCards] = useState(jobSeekerConnected.skillsV2);

  useEffect(async () => {
    const res = await request('GET', 'skills');
    let tabSkills = [];
    for (const skill of res) {
      tabSkills.push({
        id: skill.id,
        item: skill.name,
      });
    }
    setSkills(tabSkills);
    // console.log(res);
  }, []);

  const handleOnChange = selectedValues => setMySkills(selectedValues);

  console.log(skills);
  console.log(mySkills);
  const handleSubmit = async () => {
    try {
      await request('DELETE', 'user-has-skills');
      Promise.all(mySkills.map(async value => {
        await create('user-has-skills', { id: value.id });
      }));
      await request('PATCH', 'user-informations/confirmUser', { data: { confirmed: true } });
      navigation.navigate('HomePage');
    } catch (e) {
      console.error(e);
    }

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
          {/*<CustomInput*/}
          {/*  placeholder={t('placeholder.skills')}*/}
          {/*  label={t('skills')}*/}
          {/*  required*/}
          {/*  value={skills}*/}
          {/*  onChange={handleOnChange}*/}
          {/*  style={styles.input}*/}
          {/*/>*/}
          {skills && <CustomPickerMultiple
            t={t}
            // style={styles.input}
            label={t('skills')}
            options={skills}
            selectedValues={mySkills}
            onValueChange={handleOnChange}
          />}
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