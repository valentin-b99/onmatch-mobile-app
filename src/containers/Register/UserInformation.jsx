import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as ImagePicker from 'expo-image-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';
import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import HelperText from 'components/Text/HelperText';
import RequiredFields from 'components/Text/RequiredFields';
import CustomInput from 'components/Input/CustomInput';
import CustomButton from 'components/Button/CustomButton';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomButtonFakeInput from '../../components/Input/CustomButtonFakeInput';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.18,
  },
  nameAndAvatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    marginTop: 15,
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

const USER_INFORMATION = [
  'lastName',
  'firstName',
  'city',
  'country',
  'phone',
  'title',
  'description',
];

const UserInformation = ({ navigation }) => {
  const { t } = useTranslation('userInformationPage');
  const container = useContainerDimensions();

  const { find, uploadMedia, update, getUser, getFileUrl, updateUser } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);
  const [userInformation, setUserInformation] = useState({
    lastName: '',
    firstName: '',
    city: '',
    country: '',
    phone: '',
    title: '',
    description: '',
  });
  const [userInformationError, setUserInformationError] = useState([]);
  const [avatarFile, setAvatarFile] = useState(null);
  const [birthDate, setBirthDate] = useState(new Date());
  const [displayBirthDate, setDisplayBirthDate] = useState(false);

  useEffect(async () => {
    setLoading(true);
    const user = await find('/users/me');

    if (!user?.userInformation) {
      setLoading(false);
      return;
    }

    setUserInformation({
      ...userInformation,
      ...user.userInformation,
      avatar: user.userInformation.avatar?.id,
      birthDate: new Date(user.userInformation.birthDate),
    });
    user?.birthDate && setBirthDate(new Date(user.userInformation.birthDate));
    setLoading(false);
  }, []);

  const handleOnChangeBirthDate = selectedDate => {
    setDisplayBirthDate(false);
    if (selectedDate) {
      setBirthDate(selectedDate);
      setUserInformation({
        ...userInformation,
        birthDate: selectedDate,
      });
    }
  };

  const handleOnChange = key => e => {
    setUserInformation({ ...userInformation, [key]: e.nativeEvent.text });
    setUserInformationError(userInformationError.filter(uie => uie !== key));
  };

  const handleUpdateAvatarFile = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });
    setAvatarFile(result);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const hasError = USER_INFORMATION.filter(ui => {
        if (!userInformation[ui]) {
          setUserInformationError(uie => [...uie, ui]);
          return true;
        }
        return false;
      });

      if (hasError.length) {
        setLoading(false);
        return;
      }

      let avatarFileUploaded;
      if (avatarFile?.uri) {
        avatarFileUploaded = await uploadMedia(
          avatarFile?.uri,
          `image/${avatarFile.uri.split('.').pop()}`,
          `avatar/${currentUser.email}`
        );
      }

      const userInfo = await update('/users/informations/me', {
        ...userInformation,
        ...(avatarFileUploaded?.[0]?.id && {
          avatar: avatarFileUploaded[0].id,
        }),
      });
      await updateUser({ userInformation: userInfo });

      if (currentUser.type === 'recruiter') {
        navigation.navigate('Recruiter/CreateCompanyPage');
      } else {
        navigation.navigate('JobSeeker/CreateCV/EducationsListPage');
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Layout
      type="wave"
      small
      hideNavbar
      scrollable
      loading={loading}
    >
      <View>
        <Header subtitle={t(`header.${currentUser.type}.subtitle`)} helper={t(`header.${currentUser.type}.helper`)} />
        <View style={styles.container}>
          <RequiredFields t={t} />
          <View style={styles.nameAndAvatarContainer}>
            <CustomInput
              t={t}
              placeholder={t('placeholder.lastName')}
              label={t('lastName')}
              value={userInformation.lastName}
              onChange={handleOnChange('lastName')}
              required
              style={[styles.inputMargin, { width: container.width - 54 - 40 - 30 }]}
              error={userInformationError.some(uie => uie === 'lastName') && t('common:thisFieldIsRequired')}
            />
            <CustomAvatar
              editable
              size="large"
              style={styles.avatar}
              uri={avatarFile?.uri ?? getFileUrl(currentUser.userInformation?.avatar, 'avatar')}
              onPress={handleUpdateAvatarFile}
            />
          </View>
          <CustomInput
            t={t}
            placeholder={t('placeholder.firstName')}
            label={t('firstName')}
            value={userInformation.firstName}
            onChange={handleOnChange('firstName')}
            required
            error={userInformationError.some(uie => uie === 'firstName') && t('common:thisFieldIsRequired')}
          />
          <CustomInput
            t={t}
            placeholder={t('placeholder.city')}
            label={t('city')}
            value={userInformation.city}
            onChange={handleOnChange('city')}
            required
            style={styles.input}
            error={userInformationError.some(uie => uie === 'city') && t('common:thisFieldIsRequired')}
          />
          <CustomInput
            t={t}
            placeholder={t('placeholder.country')}
            label={t('country')}
            value={userInformation.country}
            onChange={handleOnChange('country')}
            required
            style={styles.input}
            error={userInformationError.some(uie => uie === 'country') && t('common:thisFieldIsRequired')}
          />
          <HelperText grey style={{ marginTop: 5 }}>
            {t(`cityHelper.${currentUser.type}`)}
          </HelperText>
          <CustomInput
            placeholder={t('placeholder.phoneNumber')}
            label={t('phoneNumber')}
            value={userInformation.phone}
            onChange={handleOnChange('phone')}
            style={styles.input}
            error={userInformationError.some(uie => uie === 'phone') && t('common:thisFieldIsRequired')}
          />


          <TouchableOpacity onPress={() => setDisplayBirthDate(true)}>
            <CustomButtonFakeInput
              label={t('birthDate')}
              value={birthDate.toLocaleDateString()}
              style={styles.input}
            />
          </TouchableOpacity>
          <DateTimePickerModal
            isVisible={displayBirthDate}
            mode="date"
            locale="fr_FR"
            onConfirm={date => handleOnChangeBirthDate(date)}
            onCancel={() => setDisplayBirthDate(false)}
          />

          <CustomInput
            t={t}
            placeholder={t('placeholder.title')}
            label={t('title')}
            value={userInformation.title}
            required
            onChange={handleOnChange('title')}
            style={styles.input}
            error={userInformationError.some(uie => uie === 'title') && t('common:thisFieldIsRequired')}
          />
          <CustomInput
            t={t}
            placeholder={t('placeholder.description')}
            label={t('description')}
            value={userInformation.description}
            onChange={handleOnChange('description')}
            multiline
            style={styles.input}
            error={userInformationError.some(uie => uie === 'description') && t('common:thisFieldIsRequired')}
          />
          <CustomButton onPress={handleSubmit} style={{ marginTop: 20, marginBottom: 20 }}>
            {t('common:next')}
          </CustomButton>
        </View>
      </View>
    </Layout>
  );
};

export default UserInformation;