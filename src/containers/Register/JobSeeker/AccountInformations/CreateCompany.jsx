import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as DocumentPicker from 'expo-document-picker';
import Layout from '../../../../components/Layout/Layout';
import Header from '../../../../components/Header/Header';
import CustomInput from '../../../../components/Input/CustomInput';
import CustomAvatar from '../../../../components/Avatar/CustomAvatar';
import CustomButton from '../../../../components/Button/CustomButton';
import { useStrapi } from '../../../../hooks/strapi';
import RequiredFields from '../../../../components/Text/RequiredFields';

const styles = StyleSheet.create({
  container: {
    height: '100%',
    display: 'flex',
    justifyContent: 'space-between',
  },
  input: {
    marginBottom: 25,
  },
  avatar: {
    backgroundColor: 'grey',
    marginBottom: 10,
    alignSelf: 'center',
  },
});

const COMPANY_INFO = [
  'name',
  'city',
  'country',
];

const CreateCompany = () => {
  const { t } = useTranslation('createCompany');
  const { request, uploadMedia, getUser, fetchUser } = useStrapi();
  const [info, setInfo] = useState({
    ...COMPANY_INFO.reduce((acc, k) => ({ ...acc, [k]: '' }), {}),
  });
  const [avatar, setAvatar] = useState(null); // id par défaut (vraiment pas dingue)
  const currentUser = getUser();

  const handleAvatar = async () => {
    const result = await DocumentPicker.getDocumentAsync();
    setAvatar(result);
  };

  const checkIfEmpty = () => {
    if (info.name === '') throw Error('missing data');
    if (info.country === '') throw Error('missing data');
    if (info.city === '') throw Error('missing data');
  };

  const handleSubmit = async () => {
    try {
      checkIfEmpty();
      const file = await uploadMedia(avatar?.uri, avatar?.mimeType, avatar?.name);
      const entreprise = await request('POST', 'companies', {
        data: {
          ...info,
          logo: file?.[0]?.id ?? 14, //14 = id par défaut
          user: currentUser.user.id,
        },
      });
      await request('POST', 'recruiter-informations', {
        data: {
          user: currentUser.user.id,
          company: entreprise.id,
        },
      });
      await request('PATCH', 'user-informations/confirmUser', { data: { confirmed: true } });
      fetchUser();
    } catch (e) {
      console.error(e);
    }
  };
  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  return (
    <Layout type="wave" hideNavbar containerStyle={styles.container}>
      <Header subtitle={t('subtitle')} helper={t('helper')}/>
      <View>
        <CustomAvatar
          size="large"
          style={styles.avatar}
          onPress={handleAvatar}
          uri={avatar?.uri}
          editable
        />
        {COMPANY_INFO.map(key => (
          <CustomInput
            t={t}
            key={key}
            placeholder={t(`placeholder.${key}`)}
            label={t(key)}
            value={info[key]}
            onChange={handleOnChange(key)}
            required
            style={styles.input}
          />
        ))}
      </View>
      <CustomButton
        onPress={handleSubmit}>
        {t('common:continue')}
      </CustomButton>
    </Layout>
  );
};

export default CreateCompany;