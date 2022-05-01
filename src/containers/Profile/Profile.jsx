import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Entypo, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import OfferCard from 'components/Card/OfferCard';
import MessageCard from 'components/Card/MessageCard';

import JobSeekerConnected from 'mockData/jobSeekerConnected';

import ProfileIconButton from './components/ProfileIconButton';
import { useStrapi } from '../../hooks/strapi';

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

const Profile = ({ isRecruiter = false }) => {
  const navigation = useNavigation();
  const container = useContainerDimensions();
  const { t } = useTranslation('profilePage');
  const { getBaseUrl, request } = useStrapi();
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const getInfoProfile = () => {
    try {
      setLoading(true);
      return request('GET', '/job-seeker/me');
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(async () => {
    const res = await getInfoProfile();
    setInfo(res);
    setLoading(false);
  }, []);


  return (
    <Layout type="wave" large scrollable loading={loading}>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <Text style={styles.text}>
            {t('welcomeOnYourProfile')}
          </Text>
          <View style={{ alignItems: 'center' }}>
            <CustomAvatar
              uri={info && getBaseUrl() + info.avatar}
              editable
              size="large"
              onPress={() => alert('coming soon')}
            />
            <Text style={styles.name}>
              {t('common:fullName', { firstName: info && info.firstName, lastName: info && info.lastName })}
            </Text>
            <Text style={styles.sub}>
              {t('ageAndTitle', {
                count: moment().diff(info && info.age, 'years'),
                title: info && info.title,
              })}
            </Text>
          </View>
          <View style={styles.buttonBox}>
            <ProfileIconButton icon="gear" Library={FontAwesome} label={t('settings')} navigateTo="TODO" />
            {!isRecruiter && (
              <ProfileIconButton icon="eye" label={t('cv')} navigateTo="CvPage" navigationParams={{ id: 1, me: true }} />
            )}
            <ProfileIconButton icon="shield" label={t('subscription')} navigateTo="TODO" />
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <View style={styles.bottomTextWrapper}>
            <Text style={styles.bottomText}>
              {t(isRecruiter ? 'lastApplications' : 'lastOffers')}
            </Text>
            <Entypo
              name="arrow-long-right"
              size={16}
              color={COLORS.BLUE_LIGHT}
              onPress={() => navigation.navigate(isRecruiter ? 'OfferListPage' : 'ApplicationListPage')}
            />
          </View>
          {
            info
            && <OfferCard
              t={t}
              title={info.lastOffer.title}
              logo={getBaseUrl() + info.lastOffer.logo}
              date={info.lastOffer.updated_at}
              isRecruiter={isRecruiter}
              status={info.lastOffer.status}
              onPress={() => alert('coming soon')}
            />
          }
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
          <MessageCard
            t={t}
            firstName="Louis"
            lastName="Finel"
            avatarStatus="idle"
            avatar={JobSeekerConnected.avatar}
            lastMessageContent="Merci beaucoup"
            lastMessageDate="2022-03-17"
            onPress={() => alert('coming soon')}
          />
        </View>
      </View>
    </Layout>
  );
};

export default Profile;