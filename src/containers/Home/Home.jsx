import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, Text, Animated, PanResponder } from 'react-native';
import { FontAwesome, Fontisto } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import TextLogo from 'components/Logo/TextLogo';
import RoundedIconButton from 'components/Button/RoundedIconButton';
import CustomCard from 'components/Card/CustomCard';

import jobSeekerConnected from 'mockData/jobSeekerConnected'; // TODO remove

import SwipableCard from './components/SwipableCard';
import JobSeekerOfferContent from './components/JobSeekerOfferContent';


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
});

const Home = ({ navigation }) => {
  const { t } = useTranslation('homePage');
  const container = useContainerDimensions();
  const { getUser, request, getBaseUrl, getToken } = useStrapi();
  const currentUser = getUser();
  const { avatar } = getUser();

  const [cards, setCards] = useState([]);
  const [cardsId, setCardsId] = useState(3);

  const swipe = useRef(new Animated.ValueXY()).current;
  const tiltSign = useRef(new Animated.Value(1)).current;

  const cardHeight = useMemo(() => container.heightFull - 10 - 5 - 54 - 45 - 5, [container.heightFull]);
  // topBar.marginTop - topBar.marginBottom - Avatar size - RoundedIconButton size - buttonsBar.marginTop

  const getOffers = async limit => {
    if (currentUser.type === 'job_seeker') {
      try {
        const offersResult = await request('GET', `/job-seeker/job-offers?limit=${limit}`);
        setCards(offersResult/*.slice(0, 3)*/.reverse());
      } catch (e) {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    } else {
      try {
        const offersResult = await request('GET', `/recruiter/job-offers?limit=${limit}`);
        setCards(offersResult/*.slice(0, 3)*/.reverse());
      } catch (e) {
        console.error(e); // TODO sentry
        alert('An error occured!'); // TODO translate
      }
    }
  };

  useEffect(() => {
    getOffers(3);
  }, []);

  useEffect(async () => {
    const offersResult = await getOffers(1);
    setCards([...offersResult, ...cards]);
  }, [cards.length]);

  const removeTopCard = useCallback(() => {
    setCards(prevState => prevState.slice(0, -1));
    swipe.setValue({ x: 0, y: 0 });
  }, [swipe]);

  const handleLike = direction => () => {
    // eslint-disable-next-line no-unused-vars
    let isDislike = direction < 0;

    // todo

    removeTopCard();
  };

  const handleSuperlike = () => {
    // todo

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
        }).start(handleSuperlike);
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
    if (direction !== 0) {
      Animated.timing(swipe.x, {
        toValue: direction * 500,
        duration: 400,
        useNativeDriver: true,
      }).start(handleSuperlike);
    } else {
      Animated.timing(swipe.y, {
        toValue: (direction - 1) * 700,
        duration: 400,
        useNativeDriver: true,
      }).start(handleLike(direction));
    }
  }, []);

  return (
    <Layout type="centeredOval">
      <View style={[styles.container, { height: container.heightFull }]}>
        <View style={styles.topBar}>
          <CustomAvatar
            uri={avatar && getBaseUrl() + avatar[0].url}
            onPress={() => navigation.navigate('ProfilePage')}
          />
          <View style={styles.topBarText}>
            <TextLogo height={20}/>
            <Text style={styles.username}>
              {t('common:fullName', { firstName: currentUser && currentUser.first_name, lastName: currentUser && currentUser.last_name })}
            </Text>
          </View>
        </View>
        <View style={{ position: 'relative', height: cardHeight, zIndex: 1 }}>
          {cards.map((data, index) => {
            const isFirst = index === cards.length - 1;
            const isThird = index === 0;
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
                {currentUser.type === 'job_offer' ? (
                  <JobSeekerOfferContent data={data}/>
                ) : (
                  <JobSeekerOfferContent data={data} /* TODO RecruiterOfferContent */ />
                )}
              </SwipableCard>
            );
          })}
          <View style={styles.backCardWrapper}>
            <CustomCard shadow="strong" style={styles.backCard}/>
          </View>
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
    </Layout>
  );
};

export default Home;
