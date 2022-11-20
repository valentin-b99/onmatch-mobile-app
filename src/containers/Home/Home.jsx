import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, Text, Animated, PanResponder, Platform, AppState, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { FontAwesome, Fontisto } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import { socket } from 'utils/socket';

import { show as setShowNavbar } from 'redux/navbar/actions';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import TextLogo from 'components/Logo/TextLogo';
import RoundedIconButton from 'components/Button/RoundedIconButton';
import CustomCard from 'components/Card/CustomCard';
import NoCardFound from 'components/Svg/NoCardFound';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';

import SwipableCard from './components/SwipableCard';
import JobSeekerOfferContent from './components/JobSeekerOfferContent';
import RecruiterOfferContent from './components/RecruiterOfferContent';
import LoadingCards from './components/LoadingCards/LoadingCards';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 5,
  },
  topBarText: {
    marginLeft: 15,
  },
  username: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.WHITE_08,
    marginTop: 8,
  },
  buttonsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 5,
  },
  backCardWrapper: {
    position: 'absolute',
    left: '4%',
    height: '100%',
    width: '100%',
    transform: [{ scale: 0.94 }],
    zIndex: -1,
  },
  backCard: {
    borderRadius: 15,
    height: '100%',
  },
  noCardWrapper: {
    position: 'absolute',
    bottom: '20%',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
});

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Home = ({ navigation }) => {
  const { t } = useTranslation('homePage');
  const route = useRoute();
  const dispatch = useDispatch();
  const container = useContainerDimensions();
  const { getUser, find, create, getFileUrl, update, updateUser } = useStrapi();
  const currentUser = getUser();

  const [loadingPage, setLoadingPage] = useState(true);
  const [loadingCards, setLoadingCards] = useState(true);
  const [cards, setCards] = useState([]);
  const [incomingCall, setIncomingCall] = useState(false);

  const swipe = useRef(new Animated.ValueXY()).current;
  const tiltSign = useRef(new Animated.Value(1)).current;

  const cardHeight = useMemo(() => container.heightFull - 10 - 5 - 54 - 45 - 5, [container.heightFull]);
  // topBar.marginTop - topBar.marginBottom - Avatar size - RoundedIconButton size - buttonsBar.marginTop

  /**
   * This useEffect is used in order to check if the user (connected) profile is completed or not
   * and redirect this user to the good page.
   * Because in the Navigation component we only check if the user is connected or not.
   */
  useEffect(async () => {
    if (currentUser) {
      await socket.emit('set:user:id', currentUser.id);
    }
    if (!currentUser.userInformation) {
      navigation.navigate(currentUser.type === 'recruiter' ? 'UserInformationPage' : 'JobSeeker/CreateCV/ChoicePage');
    } else if (currentUser.type === 'job_seeker') {
      if (
        currentUser.userSkills === undefined
        || currentUser.educations === undefined
        || currentUser.experiences === undefined
        || currentUser.jobSeekerApplications === undefined
        || currentUser.jobContracts === undefined
        || currentUser.jobWorkHours === undefined
        || currentUser.jobSeekerSalary === undefined
      ) {
        setLoadingPage(true);
        const user = await find('/job-seekers/me')
          .catch(console.error);
        if (user) {
          await updateUser({
            userSkills: user.userSkills,
            educations: user.educations,
            experiences: user.experiences,
            jobSeekerApplications: user.jobSeekerApplications,
            jobContracts: user.jobContracts,
            jobWorkHours: user.jobWorkHours,
            jobSeekerSalary: user.jobSeekerSalary,
          });
        }
        setLoadingPage(false);
      } else if (route.name === 'HomePage') {
        if (!currentUser.userInformation.createCvEducationCompleted) {
          navigation.navigate('JobSeeker/CreateCV/EducationsListPage');
        } else if (!currentUser.userInformation.createCvExperienceCompleted) {
          navigation.navigate('JobSeeker/CreateCV/ExperiencesListPage');
        } else if (!currentUser.userSkills.length) {
          navigation.navigate('JobSeeker/CreateCV/CreateCvSkillsPage');
        } else if (
          !currentUser.jobContracts.length
          || !currentUser.jobWorkHours.length
          || !currentUser.jobSeekerSalary
        ) {
          navigation.navigate('JobSeeker/JobResearchInformationPage');
        } else {
          await dispatch(setShowNavbar());
        }
      }
    } else if (currentUser.type === 'recruiter') {
      if (currentUser.recruiterCompany === undefined) {
        setLoadingPage(true);
        const user = await find('/recruiters/me')
          .catch(console.error);
        if (user) {
          await updateUser({
            recruiterCompany: user.recruiterCompany,
          });
        }
        setLoadingPage(false);
      } else if (route.name === 'HomePage') {
        if (!currentUser.recruiterCompany) {
          navigation.navigate('Recruiter/CreateCompanyPage');
        } else {
          await dispatch(setShowNavbar());
        }
      }
    }
  }, [currentUser]);

  useEffect(() => {
    const handleAppStateChange = appState => {
      if (appState === 'active') {
        socket.emit('set:user:status:connected');
        reloadOffers();
      }
      if (appState === 'background') {
        socket.emit('set:user:status:idle');
      }
    };

    const appState = AppState.addEventListener('change', handleAppStateChange);

    return () => appState && appState.remove();
  }, []);

  const getOffers = async limit => {
    if (!currentUser.userInformation) return;

    if (currentUser.type === 'job_seeker') {
      if (
        !currentUser.userInformation.createCvEducationCompleted
        || !currentUser.userInformation.createCvExperienceCompleted
        || !currentUser.userSkills.length
        || !currentUser.jobContracts.length
        || !currentUser.jobWorkHours.length
        || !currentUser.jobSeekerSalary
      ) {
        return;
      }
      try {
        const offersResult = await find('/job-seekers/job-offers', { limit });
        setCards([...offersResult.reverse(), ...cards]);
      } catch (e) {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    } else {
      if (!currentUser.recruiterCompany) {
        return;
      }
      try {
        const jobSeekersResult = await find('/recruiters/job-seekers', { limit });
        setCards([...jobSeekersResult.reverse(), ...cards]);
      } catch (e) {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    }
  };

  const reloadOffers = async () => {
    if (cards.length) {
      return;
    }
    setLoadingCards(true);
    await getOffers(50);
    setLoadingCards(false);
  };

  useEffect(async () => {
    reloadOffers();
  }, [cards.length, currentUser]);

  const setupNotification = async () => {
    let expoToken;
    await registerForPushNotificationsAsync()
      .then(token => {
        if (token) {
          expoToken = token.slice(18, token.length - 1);
        }
      }).catch(e => {
        console.error(e); // TODO sentry
      });

    if (
      expoToken
      && !currentUser.userNotificationTokens?.some(unt => unt.token === expoToken)
    ) {
      try {
        await create('/users/notification-tokens', { token: expoToken });
      } catch (e) {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    }
  };

  useEffect(async () => {
    setupNotification();
  }, [currentUser]);

  async function registerForPushNotificationsAsync() {
    let token;
    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== 'granted') {
        alert('Failed to get push token for push notification!');
        return;
      }
      token = (await Notifications.getExpoPushTokenAsync()).data;
    } else {
      //console.error('Must use physical device for Push Notifications');
    }

    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: COLORS.BLUE,
      });
    }

    return token;
  }

  const removeTopCard = useCallback(() => {
    setCards(prevState => prevState.slice(0, -1));
    swipe.setValue({ x: 0, y: 0 });
  }, [swipe]);

  const handleLike = direction => async () => {
    const isDislike = direction < 0;
    const card = cards[cards.length - 1];

    if (isDislike) {
      try {
        if (currentUser?.type === 'job_seeker') {
          await create(`/job-seekers/job-offers/${card.id}/status`, {
            status: 'unlike',
          });
        } else {
          await update('/recruiters/job-offers/applications', card.id, {
            status: 'refused',
          });
        }
        removeTopCard();
      } catch (e) {
        console.error(e);
        alert('Error with dislike');
      }
    } else {
      try {
        if (currentUser?.type === 'job_seeker') {
          await create(`/job-seekers/job-offers/${card.id}/status`, {
            status: 'like',
          });
          navigation.navigate('PreEntretienPage', {
            offerId: card.id,
            companyName: card.company.name,
            title: card.title,
          });
        } else {
          await update('/recruiters/job-offers/applications', card.id, {
            status: 'accepted',
          });
        }
        removeTopCard();
      } catch (e) {
        console.error(e);
        alert('Error with like');
      }
    }
  };

  const handleSuperLike = async () => {
    const card = cards[cards.length - 1];

    try {
      if (currentUser?.type === 'job_seeker') {
        await create(`/job-seekers/job-offers/${card.id}/status`, {
          status: 'super_like',
        });
        navigation.navigate('PreEntretienPage', {
          offerId: card.id,
          companyName: card.company.name,
          title: card.title,
        });
      } else {
        await update('/recruiters/job-offers/applications', card.id, {
          status: 'accepted',
        });
      }
      removeTopCard();
    } catch (e) {
      console.error(e);
      alert('Error with superlike');
    }

    removeTopCard();
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, { dx, dy, y0 }) => {
      swipe.setValue({ x: dx, y: dy });
      tiltSign.setValue(y0 > WINDOW.height / 2 ? 1 : -1);
    },
    onPanResponderRelease: (_, { dx, dy }) => {
      const directionX = Math.sign(dx);
      const directionY = Math.sign(dy);
      const isActionActiveX = Math.abs(dx) > 150;
      const isActionActiveY = Math.abs(dy) > 300;

      if (isActionActiveY === true && directionY < 0) {
        Animated.timing(swipe, {
          duration: 500,
          toValue: {
            x: dx,
            y: directionY * 900,
          },
          useNativeDriver: true,
        }).start(handleSuperLike);
      } else if (isActionActiveY !== true && isActionActiveX !== false) {
        Animated.timing(swipe, {
          duration: 500,
          toValue: {
            x: directionX * 800,
            y: dy,
          },
          useNativeDriver: true,
        }).start(handleLike(directionX));
      } else {
        Animated.spring(swipe, {
          toValue: {
            x: 0,
            y: 0,
          },
          useNativeDriver: true,
          friction: 5,
        }).start();
      }
    },
  });

  const handleButtonLike = useCallback(direction => () => {
    if (direction === 0) {
      Animated.timing(swipe.y, {
        toValue: -1 * 700,
        duration: 400,
        useNativeDriver: true,
      }).start(handleSuperLike);
    } else {
      Animated.timing(swipe.x, {
        toValue: direction * 500,
        duration: 400,
        useNativeDriver: true,
      }).start(handleLike(direction));
    }
  }, [swipe, handleLike, handleSuperLike]);

  const getMyRooms = listOfRooms => {
    let Myrooms = [];
    listOfRooms.forEach(room => {
      if (room.users.forEach(user => {
        if (user.id === currentUser.id) {
          Myrooms.push(room);
        }
      }));
    });
    return Myrooms;
  };

  const handleStartIncomingCall = () => {
    socket.on('offerCall', async data => {
      console.log('offerCall', data);
      if (!incomingCall) {
        setIncomingCall(true);
        Alert.alert(
          'Appel entrant',
          `${data.data.senderName} veux faire un appel vidéo`,
          [
            {
              text: 'Answer',
              onPress: () => {
                setIncomingCall(false);
                navigation.navigate('IncomingCallPage', {
                  offerIceCandidate: data.data.offerIceCandidate,
                  offerLocalDescription: data.data.offerLocalDescription,
                  receiver: data.data.receiver,
                  sender: data.data.sender,
                  senderName: data.data.senderName,
                });
              },
            },
            {
              text: 'Reject',
              onPress: () => {
                setIncomingCall(false);
                socket.emit('sendEndCall', {
                  receiver: data.data.receiver,
                });
              },
            },
          ],
          { cancelable: false }
        );
      }
    });
  };

  useEffect(() => {
    if (currentUser?.type === 'job_seeker') {
      handleStartIncomingCall();
    }
  }
  , []);

  useEffect(async () => {
    const messageRooms = await find('/messages/rooms');
    const Myrooms = getMyRooms(messageRooms);

    Myrooms.forEach(room => {
      socket.emit('messages:join', {
        roomId: room.id,
      });
    });
  }, []);

  if (!currentUser) return null;

  return (
    <Layout small type="centeredOval" loading={loadingPage}>
      <View style={[styles.container, { height: container.heightFull }]}>
        <View style={styles.topBar}>
          <CustomAvatar
            uri={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
            onPress={() => navigation.navigate('ProfilePage')}
          />
          <CustomTouchableOpacity onPress={reloadOffers}>
            <View style={styles.topBarText}>
              <TextLogo height={20} />
              <Text style={styles.username}>
                {t('common:fullName', currentUser?.userInformation)}
              </Text>
            </View>
          </CustomTouchableOpacity>
        </View>
        {loadingCards ? (
          <LoadingCards />
        ) : (
          <>
            {cards.length < 2 && (
              <View style={styles.noCardWrapper}>
                <CustomTouchableOpacity onPress={reloadOffers}>
                  <NoCardFound />
                </CustomTouchableOpacity>
                {currentUser?.type === 'recruiter' ? (
                  <Text style={{ textAlign: 'center', marginTop: '10%', fontSize: 20 }}>{t('noJobSeekerFound')}</Text>
                ) : (
                  <Text style={{ textAlign: 'center', marginTop: '10%', fontSize: 20 }}>{t('noJobOfferFound')}</Text>
                )}
              </View>
            )}
            {cards.length >= 1 && (
              <View>
                <View style={{ position: 'relative', height: cardHeight, zIndex: 1 }}>
                  {cards.slice(-3).map((data, index) => {
                    const isFirst = index === cards.slice(-3).length - 1;
                    const isThird = index === 0 && !isFirst;
                    const dragHandlers = isFirst ? panResponder.panHandlers : {};

                    return (
                      <SwipableCard
                        key={data.id}
                        isFirst={isFirst}
                        isThird={isThird}
                        swipe={swipe}
                        tiltSign={tiltSign}
                        {...dragHandlers}
                      >
                        {currentUser.type === 'job_seeker' ? (
                          <JobSeekerOfferContent data={data} />
                        ) : (
                          <RecruiterOfferContent data={data} />
                        )}
                      </SwipableCard>
                    );
                  })}
                  {cards.length > 1 && (
                    <View style={styles.backCardWrapper}>
                      <CustomCard shadow="strong" style={styles.backCard} />
                    </View>
                  )}
                </View>
                <View style={styles.buttonsBar}>
                  <RoundedIconButton
                    name="thumbs-down"
                    Library={FontAwesome}
                    backgroundColor={COLORS.RED}
                    onPress={handleButtonLike(-1)}
                    buttonSize={45}
                    iconSize={22}
                    style={{ transform: [{ scaleX: -1 }] }}
                  />
                  <RoundedIconButton
                    name="star"
                    Library={Fontisto}
                    backgroundColor={COLORS.WHITE}
                    iconColor={COLORS.BLUE_LIGHT}
                    onPress={handleButtonLike(0)}
                    buttonSize={30}
                    iconSize={16}
                  />
                  <RoundedIconButton
                    name="thumbs-up"
                    Library={FontAwesome}
                    backgroundColor={COLORS.GREEN}
                    onPress={handleButtonLike(1)}
                    buttonSize={45}
                    iconSize={22}
                  />
                </View>
              </View>
            )}
          </>
        )}
      </View>
    </Layout>
  );
};

export default Home;
