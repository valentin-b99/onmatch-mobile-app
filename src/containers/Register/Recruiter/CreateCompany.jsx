import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'expo-image-picker';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomInput from 'components/Input/CustomInput';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomButton from 'components/Button/CustomButton';
import RequiredFields from 'components/Text/RequiredFields';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.11,
  },
  nameAndLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    marginBottom: 15,
  },
  inputMargin: {
    marginRight: 15,
  },
  avatar: {
    backgroundColor: COLORS.GREY_LIGHT_08,
    marginBottom: 10,
    alignSelf: 'center',
  },
});

const COMPANY_INFORMATION = [
  'name',
  'city',
  'country',
];

const CreateCompany = ({ navigation }) => {
  const { t } = useTranslation('createCompanyPage');
  const { uploadMedia, getUser, update, updateUser, getFileUrl } = useStrapi();
  const container = useContainerDimensions();
  const currentUser = getUser();

  const [loading, setLoading] = useState(false);
  const [company, setCompany] = useState({
    name: currentUser.recruiterCompany?.name,
    city: currentUser.recruiterCompany?.city,
    country: currentUser.recruiterCompany?.country,
  });
  const [companyError, setCompanyError] = useState([]);
  const [logoFile, setLogoFile] = useState(null);

  const handleOnChange = key => e => {
    setCompany({ ...company, [key]: e.nativeEvent.text });
    setCompanyError(companyError.filter(ce => ce !== key));
  };

  const handleUpdateLogoFile = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });
    setLogoFile(result);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const hasError = COMPANY_INFORMATION.filter(ci => {
        if (!company[ci]) {
          setCompanyError(cie => [...cie, ci]);
          return true;
        }
        return false;
      });

      if (hasError.length) return;

      let logoFileUploaded;
      if (logoFile?.uri) {
        logoFileUploaded = await uploadMedia(
          logoFile.uri,
          `image/${logoFile.uri.split('.').pop()}`,
          `company/${company.name}`
        );
      }

      const recruiterCompany = await update('/recruiters/companies', {
        ...company,
        ...(logoFileUploaded?.[0]?.id && {
          logo: logoFileUploaded[0].id,
        }),
      });
      await updateUser({ recruiterCompany });
      navigation.navigate('HomePage');
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.submit.title'), t('error.submit.message'));
    }
    setLoading(false);
  };

  return (
    <Layout
      type="wave"
      small
      hideNavbar
      backButton={() => navigation.navigate('UserInformationPage')}
      loading={loading}
    >
      <Header subtitle={t('subtitle')} helper={t('helper')} />
      <View
        onLayout={container.handleOnLayout}
        style={[styles.container, {
          height: container.height === 'auto'
            ? 'auto'
            : container.height - container.insets - (WINDOW.height * 0.11) - 50,
        }]}
      >
        <RequiredFields t={t} />
        <View style={styles.nameAndLogoContainer}>
          <CustomInput
            t={t}
            placeholder={t('placeholder.name')}
            label={t('name')}
            value={company.name}
            onChange={handleOnChange('name')}
            required
            style={[styles.inputMargin, { width: container.width - 54 - 40 - 30 }]}
            error={companyError.some(ce => ce === 'name') && t('common:thisFieldIsRequired')}
          />
          <CustomAvatar
            editable
            size="large"
            style={styles.avatar}
            uri={logoFile?.uri ?? getFileUrl(currentUser.recruiterCompany?.logo, 'company')}
            onPress={handleUpdateLogoFile}
          />
        </View>
        <CustomInput
          t={t}
          placeholder={t('placeholder.city')}
          label={t('city')}
          value={company.city}
          onChange={handleOnChange('city')}
          required
          style={styles.input}
          error={companyError.some(ce => ce === 'city') && t('common:thisFieldIsRequired')}
        />
        <CustomInput
          t={t}
          placeholder={t('placeholder.country')}
          label={t('country')}
          value={company.country}
          onChange={handleOnChange('country')}
          required
          style={styles.input}
          error={companyError.some(ce => ce === 'country') && t('common:thisFieldIsRequired')}
        />
        <CustomButton onPress={handleSubmit}>
          {t('common:save')}
        </CustomButton>
      </View>
    </Layout>
  );
};

export default CreateCompany;