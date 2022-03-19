import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Text, Animated, PanResponder } from 'react-native';
import { FontAwesome, Fontisto } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import TextLogo from 'components/Logo/TextLogo';
import RoundedIconButton from 'components/Button/RoundedIconButton';
import CustomCard from 'components/Card/CustomCard';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import WINDOW from '../../constants/window';


const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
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
    marginTop: 30,
  },
});

const Home = ({ navigation }) => {
  const container = useContainerDimensions();
  const [cards, setCards] = useState([{}]);
  const swipe = useRef(new Animated.ValueXY()).current;
  const tiltSign = useRef(new Animated.Value(1)).current;

  const cardHeight = container.heightFull - 10 - 10 - 54 - 45 - 30;
  // topBar.marginTop - topBar.marginBottom - Avatar size - RoundedIconButton size - buttonsBar.marginTop

  useEffect(() => {
    if (!cards.length) {
      setCards([{}]);
    }
  }, [cards.length]);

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

      if (isActionActiveY === true) {
        Animated.timing(swipe, {
          duration: 500,
          toValue: {
            x: dx,
            y: directionY * 900,
          },
          useNativeDriver: true,
        }).start(removeTopCard);
      } else if (isActionActiveY !== true && isActionActiveX !== false) {
        Animated.timing(swipe, {
          duration: 500,
          toValue: {
            x: directionX * 800,
            y: dy,
          },
          useNativeDriver: true,
        }).start(removeTopCard);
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

  const removeTopCard = useCallback(() => {
    setCards(prevState => prevState.slice(1));
    swipe.setValue({ x: 0, y: 0 });
  }, [swipe]);

  const handleChoice = useCallback(direction => {
    if (direction !== 0) {
      Animated.timing(swipe.x, {
        toValue: direction * 500,
        duration: 400,
        useNativeDriver: true,
      }).start(removeTopCard);
    } else {
      Animated.timing(swipe.y, {
        toValue: (direction - 1) * 700,
        duration: 400,
        useNativeDriver: true,
      }).start(removeTopCard);
    }
  }, []);

  return (
    <Layout type="centeredOval" navigation={navigation}>
      <View style={[styles.container, { height: container.heightFull }]}>
        <View style={styles.topBar}>
          <CustomAvatar uri={jobSeekerConnected.avatar} onPress={() => alert('coming soon')}/>
          <View style={styles.topBarText}>
            <TextLogo height={20}/>
            <Text style={styles.username}>
              {jobSeekerConnected.firstName}
              &nbsp;
              {jobSeekerConnected.lastName}
            </Text>
          </View>
        </View>
        <View style={{ position: 'relative', height: cardHeight }}>
          {cards.map((profile, index) => {
            const isFirst = index === 0;
            const dragHandlers = isFirst ? panResponder.panHandlers : {};

            return (
              <CustomCard
                key={index}
                shadow="strong"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: cardHeight }}
                isFirst={isFirst}
                swipe={swipe}
                tiltSign={tiltSign}
                {...dragHandlers}
              >
                <Text>
                  LOL
                </Text>
              </CustomCard>
            );
          })}
        </View>
        <View style={styles.buttonsBar}>
          <RoundedIconButton
            name="thumbs-down"
            Library={FontAwesome}
            backgroundColor={COLORS.RED}
            onPress={() => handleChoice(-1)}
            buttonSize={45}
            iconSize={22}
            style={{ transform: [{ scaleX: -1 }] }}
          />
          <RoundedIconButton
            name="star"
            Library={Fontisto}
            backgroundColor={COLORS.WHITE}
            iconColor={COLORS.BLUE_LIGHT}
            onPress={() => handleChoice(0)}
            buttonSize={30}
            iconSize={16}
          />
          <RoundedIconButton
            name="thumbs-up"
            Library={FontAwesome}
            backgroundColor={COLORS.GREEN}
            onPress={() => handleChoice(1)}
            buttonSize={45}
            iconSize={22}
          />
        </View>
      </View>
    </Layout>
  );
};

export default Home;
