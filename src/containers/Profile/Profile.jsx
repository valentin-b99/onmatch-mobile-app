import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Entypo, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';
import JobSeekerConnected from 'mockData/jobSeekerConnected';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import OfferCard from 'components/Card/OfferCard';
import MessageCard from 'components/Card/MessageCard';
import ProfileIconButton from 'components/Profile/ProfileIconButton';
import ErrorModal from '../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  header: {
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: WINDOW.height / 2.1,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  bottomContainer: {
    flexDirection: 'column',
    alignSelf: 'flex-start',
    textAlign: 'left',
    width: '100%',
  },
  bottomTextWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  bottomText: {
    fontWeight: '500',
  },
});

const Profile = () => {
  const navigation = useNavigation();
  const container = useContainerDimensions();
  const { t } = useTranslation('profilePage');
  const { getUrl, findOne, getUser } = useStrapi();
  const { type } = getUser();

  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState([{}, false]);

  const getInfoProfile = () => {
    if (type && type === 'job_seeker') {
      try {
        setLoading(true);
        return findOne('/job-seeker', 'me');
      } catch (e) {
        setError(e);
      }
    } else {
      try {
        setLoading(true);
        return findOne('/job-seeker', 'me');
      } catch (e) {
        setError(e);
      }
    }
  };

  useEffect(async () => {
    const res = await getInfoProfile();
    setInfo(res);
    setLoading(false);
  }, []);


  return (
    <Layout type="wave" large scrollable loading={loading}>
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <Text style={styles.text}>
            {t('welcomeOnYourProfile')}
          </Text>
          <View style={{ alignItems: 'center' }}>
            <CustomAvatar
              uri={getUrl(info?.avatar)}
              editable
              size="large"
              onPress={() => alert('coming soon')}
            />
            <Text style={styles.name}>
              {t('common:fullName', { firstName: info?.firstName, lastName: info?.lastName })}
            </Text>
            <Text style={styles.sub}>
              {t('ageAndTitle', {
                count: moment().diff(info?.age, 'years'),
                title: info?.title,
              })}
            </Text>
          </View>
          <View style={styles.buttonBox}>
            <ProfileIconButton icon="gear" Library={FontAwesome} label={t('settings')} navigateTo="SettingsPage" />
            {type === 'job_seeker' && (
              <ProfileIconButton
                icon="eye"
                label={t('cv')}
                navigateTo="CvPage"
                navigationParams={{ id: 1, me: true }}
              />
            )}
            <ProfileIconButton icon="shield" label={t('subscription')} navigateTo="TODO" />
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>
              {t(type !== 'job_seeker' ? 'lastApplications' : 'lastOffers')}
            </Text>
            <Entypo
              name="arrow-long-right"
              size={16}
              color={COLORS.BLUE_LIGHT}
              onPress={() => navigation.navigate('ApplicationListPage')}
            />
          </View>
          {info && Object.keys(info?.lastOffer).length !== 0 ? (
            <OfferCard
              t={t}
              title={info?.lastOffer.title}
              logo={getUrl(info?.lastOffer.logo)}
              date={info?.lastOffer.updated_at}
              isRecruiter={type !== 'job_seeker'}
              status={info?.lastOffer.status}
              onPress={() => alert('coming soon')}
            />
          ) : type === 'job_seeker' ? (
            <Text style={{ marginTop: 8 }}>{t('noJobOffers')}</Text>
          ) : (
            <Text style={{ marginTop: 8 }}>{t('noApplications')}</Text>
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
          {info && Object.keys(info?.lastMessage).length !== 0 ? (
            <MessageCard
              t={t}
              firstName="Louis"
              lastName="Finel"
              avatarStatus="idle"
              avatar={JobSeekerConnected.avatar}
              lastMessageContent={t('thanks')}
              lastMessageDate="2022-03-17"
              onPress={() => alert('coming soon')}
            />
          ) : (
            <Text style={{ marginTop: 8 }}>{t('noMessage')}</Text>
          )}
        </View>
      </View>
    </Layout>
  );
};

export default Profile;