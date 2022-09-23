import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import WINDOW from 'constants/window';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import RequiredFields from 'components/Text/RequiredFields';
import CustomButton from 'components/Button/CustomButton';
import CustomPickerMultiple from 'components/Picker/CustomPickerMultiple';
import ErrorModal from '../../../../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
});

const CreateCvSkillsInfo = () => {
  const { t } = useTranslation('createCvSkillsPage');
  const { find, create, update, delete: del, fetchUser } = useStrapi();

  const [skills, setSkills] = useState(null);
  const [mySkills, setMySkills] = useState([]);
  const [error, setError] = useState([{}, false]);

  useEffect(async () => {
    const res = await find('/skills');
    let tabSkills = [];
    for (const skill of res) {
      tabSkills.push({
        id: skill.id,
        item: skill.name,
      });
    }
    setSkills(tabSkills);
  }, []);

  const handleOnChange = selectedValues => setMySkills(selectedValues);

  const handleSubmit = async () => {
    try {
      await del('/user-has-skills');
      await Promise.all(mySkills.map(async value => {
        await create('user-has-skills', { id: value.id });
      }));
      await update('/user-informations', 'confirmUser', { confirmed: true });
      fetchUser();
    } catch (e) {
      setError(e);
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
        <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
        <Header subtitle={t('subtitle')} helper={t('helper')} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          {skills && (
            <CustomPickerMultiple
              t={t}
              label={t('skills')}
              options={skills}
              selectedValues={mySkills}
              onValueChange={handleOnChange}
            />
          )}
          <View>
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