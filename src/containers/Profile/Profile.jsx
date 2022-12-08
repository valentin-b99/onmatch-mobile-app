import React, { useEffect, useMemo, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Entypo, FontAwesome } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import moment from 'moment';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import OfferCard from 'components/Card/OfferCard';
import MessageCard from 'components/Card/MessageCard';
import ProfileIconButton from 'components/Profile/ProfileIconButton';
import HelperText from 'components/Text/HelperText';
import CustomButton from 'components/Button/CustomButton';
import CVCard from '../../components/Card/CVCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  header: {
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: WINDOW.height / 2.7,
    marginBottom: 50,
  },
  text: {
    fontSize: 22,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    marginTop: 10,
  },
  name: {
    marginTop: 15,
    fontSize: 18,
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  sub: {
    fontSize: 16,
    color: COLORS.WHITE,
  },
  buttonBox: {
    width: '35%',
    marginTop: 25,
  },
  bottomContainer: {
    flexDirection: 'column',
    alignSelf: 'flex-start',
    textAlign: 'left',
    width: '100%',
    marginTop: 15,
  },
  bottomTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  bottomText: {
    fontWeight: '500',
  },
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
});

const Profile = ({ navigation }) => {
  const { t } = useTranslation('profilePage');
  const container = useContainerDimensions();
  const { getFileUrl, find, getUser, updateUser, uploadMedia, update } = useStrapi();
  const currentUser = getUser();

  const [loading, setLoading] = useState(true);

  useEffect(async () => {
    setLoading(true);
    const messageRooms = await find('/messages/rooms');
    await updateUser({ messageRooms });
    if (currentUser.type === 'job_seeker') {
      const jobSeekerApplications = await find('/job-seekers/job-offers/applications');
      await updateUser({ jobSeekerApplications });
    } else {
      const recruiterJobOffersApplications = await find('/recruiters/job-offers/all/applications');
      await updateUser({ recruiterJobOffersApplications });
      // const recruiterJobOffers = await find('/recruiters/job-offers');
      // await updateUser({ recruiterJobOffers });
    }
    setLoading(false);
  }, []);

  const handleUpdateAvatarFile = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });
    if (result?.uri) {
      const avatarFileUploaded = await uploadMedia(
        result?.uri,
        `image/${result.uri.split('.').pop()}`,
        `avatar/${currentUser.email}`
      );
      if (avatarFileUploaded?.[0]?.id) {
        const userInformation = await update('/users/informations/me', {
          avatar: avatarFileUploaded[0].id,
        });
        await updateUser({ userInformation });
      }
    }
  };

  const lastJobSeekerApplication = useMemo(() =>
    currentUser?.jobSeekerApplications?.length
      && currentUser.jobSeekerApplications[currentUser.jobSeekerApplications.length - 1]
  , [currentUser?.jobSeekerApplications]);

  const lastRecruiterJobOfferApplication = useMemo(() =>
    currentUser?.recruiterJobOffersApplications?.length
      && currentUser.recruiterJobOffersApplications[currentUser.recruiterJobOffersApplications.length - 1]
  , [currentUser?.recruiterJobOffersApplications]);

  const lastMessageRoom = useMemo(() =>
    currentUser?.messageRooms?.length
      && currentUser.messageRooms[currentUser.messageRooms.length - 1],
  [currentUser?.messageRooms]
  );
  const lastMessage = useMemo(() =>
    lastMessageRoom?.messages?.length
      && lastMessageRoom.messages[lastMessageRoom.messages.length - 1],
  [lastMessageRoom]
  );
  const lastMessageRoomReceiver = useMemo(() =>
    lastMessageRoom?.users?.find(u => u.id !== currentUser.id),
  [lastMessageRoom]
  );

  return (
    <Layout type="wave" medium scrollable loading={loading}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <View style={styles.topContainer}>
            <Text style={styles.text}>
              {t('welcomeOnYourProfile')}
            </Text>
            <ProfileIconButton icon="gear" Library={FontAwesome} navigateTo="SettingsPage" />
          </View>
          <View style={{ alignItems: 'center', marginTop: 5 }}>
            <CustomAvatar
              uri={getFileUrl(currentUser.userInformation?.avatar, 'avatar')}
              editable
              size="extraLarge"
              onPress={handleUpdateAvatarFile}
            />
            <Text style={styles.name}>
              {t('common:fullName', currentUser.userInformation)}
            </Text>
            <Text style={styles.sub}>
              {t('ageAndTitle', {
                count: moment().diff(currentUser.userInformation?.birthDate, 'years'),
                title: currentUser.userInformation?.title,
              })}
            </Text>
          </View>
          <View style={styles.buttonBox}>
            {currentUser.type === 'job_seeker' && (
              <CustomButton
                invertColor
                onPress={() => navigation.navigate('CvPage', { me: true })}
                style={{ width: '100%' }}
                small
              >
                <Text style={{ fontSize: 13 }}>{t('seeMyCV')}</Text>
              </CustomButton>
            )}
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>
              {t('lastApplications')}
            </Text>
            <Entypo
              name="arrow-long-right"
              size={16}
              color={COLORS.BLUE_LIGHT}
              onPress={() => navigation.navigate(currentUser?.type === 'job_seeker'
                ? 'ApplicationListPage'
                : 'RecruiterLastApplicationListPage'
              )}
            />
          </View>

          {currentUser.type === 'job_seeker' ? (
            lastJobSeekerApplication ? (
              <OfferCard
                t={t}
                title={lastJobSeekerApplication.jobOffer?.title}
                logo={getFileUrl(lastJobSeekerApplication.jobOffer?.company.logo, 'offer')}
                date={lastJobSeekerApplication.updatedAt}
                status={lastJobSeekerApplication.status}
                onPress={() => navigation.navigate('OfferPage', { id: lastJobSeekerApplication.jobOffer?.id })}
              />
            ) : (
              <HelperText grey style={{ marginTop: 8 }}>{t('noApplications')}</HelperText>
            )
          ) : (
            lastRecruiterJobOfferApplication ? (
              <CVCard
                key={lastRecruiterJobOfferApplication.user.userInformation.id}
                firstName={lastRecruiterJobOfferApplication.user.userInformation.firstName}
                lastName={lastRecruiterJobOfferApplication.user.userInformation.lastName}
                avatar={lastRecruiterJobOfferApplication.user.userInformation.avatar}
                title={lastRecruiterJobOfferApplication.user.userInformation.title}
                skills={lastRecruiterJobOfferApplication.user.userSkills.map(us => us.skill)}
                status={lastRecruiterJobOfferApplication.status}
                onPress={() => navigation.navigate('CvPage', {
                  userId: lastRecruiterJobOfferApplication.user.id,
                  jobOfferId: lastRecruiterJobOfferApplication.jobOffer.id,
                })}
                /* longPressBottomModalProps={{
                  title: t('bottomModalTitle'),
                  buttons: [
                    {
                      key: 'delete',
                      text: t('bottomModalDeleteButton'),
                      squared: true,
                      onPress: () => null, // TODO
                    },
                    {
                      key: 'delete-and-report',
                      text: t('bottomModalDeleteAndReportButton'),
                      squared: true,
                      invertColor: true,
                      onPress: () => null, // TODO
                    },
                  ],
                }} */
              />
            ) : (
              <HelperText grey style={{ marginTop: 8 }}>{t('noApplications')}</HelperText>
            )
          )}
          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>
              {t('lastMessages')}
            </Text>
            <Entypo
              name="arrow-long-right"
              size={16}
              color={COLORS.BLUE_LIGHT}
              onPress={() => navigation.navigate('MessageListPage')}
            />
          </View>
          {lastMessageRoomReceiver && lastMessage ? (
            <MessageCard
              t={t}
              firstName={lastMessageRoomReceiver.userInformation.firstName}
              lastName={lastMessageRoomReceiver.userInformation.lastName}
              avatar={getFileUrl(lastMessageRoomReceiver.userInformation.avatar, 'avatar')}
              lastMessageSentByYou={lastMessage.user.id === currentUser.id}
              lastMessageContent={lastMessage.content}
              lastMessageDate={lastMessage.createdAt}
              lastMessageUnread={!lastMessage.messageReads.length && lastMessage.user.id !== currentUser.id}
              onPress={() => navigation.navigate('DiscussionPage', { messageRoomId: lastMessageRoom.id })}
            />
          ) : (
            <HelperText grey style={{ marginTop: 8 }}>{t('noMessage')}</HelperText>
          )}
        </View>
      </View>
    </Layout>
  );
};

export default Profile;