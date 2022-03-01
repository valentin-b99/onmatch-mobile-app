/* eslint-disable arrow-parens */
import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  Animated,
  Dimensions,
  PanResponder,
  StyleSheet,
  View,
} from 'react-native';
import DislikeButton from '../../components/Buttons/DislikeButton';
import LikeButton from '../../components/Buttons/LikeButton';
import SuperLikeButton from '../../components/Buttons/SuperLikeButton';
import JobSeekerCard from '../../components/Cards/JobSeekerCard';
import Background from './components/Background';
import TopBarJobSeeker from './components/TopBarJobSeeker';

const mock_data = [
  {
    id: 0,
    // eslint-disable-next-line max-len
    img: 'https://www.mecagine.com/wp-content/uploads/2019/04/picto-avisto-600px.jpg',
    society: 'Avisto',
    city: 'Aix-en-provence',
    location: '13.6',
    title: 'Développeur web full stack',
    // eslint-disable-next-line max-len
    desc: 'Vente en ligne de forfaits de ski, PIM, sites dynamiques multilingues, bases documentaires, espaces collaboratifs vous attendent, dans une ambiance apaisée et proche de la nature.',
    info_contrat: [
      'CDD',
      'Immédiate',
      'Bac +4',
      'Développement web: 1 an',
      '25/30K annuel',
    ],
    competences: [
      {
        name: 'React',
        logo: 'react',
        common: true,
      },
      {
        name: 'Node.js',
        logo: 'nodejs',
        common: false,
      },
    ],
  },
];

const mock_jobseeker = {
  name: 'Julien',
};

export const JobSeekerHome = () => {
  const height = Dimensions.get('window').height;
  const swipe = useRef(new Animated.ValueXY()).current;
  const tiltSign = useRef(new Animated.Value(1)).current;
  const [cards, setCards] = useState(mock_data);

  useEffect(() => {
    if (!cards.length) {
      setCards(mock_data);
    }
  }, [cards.length]);

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, { dx, dy, y0 }) => {
      swipe.setValue({ x: dx, y: dy });
      tiltSign.setValue(y0 > height / 2 ? 1 : -1);
    },
    onPanResponderRelease: (_, { dx, dy }) => {
      const directionX = Math.sign(dx);
      const directionY = Math.sign(dy);
      const isActionActiveX = Math.abs(dx) > 150;
      const isActionActiveY = Math.abs(dy) > 300;

      if (isActionActiveY === true) {
        Animated.timing(swipe, {
          duration: 200,
          toValue: {
            x: dx,
            y: directionY * 700,
          },
          useNativeDriver: true,
        }).start(removeTopCard);
      } else if (isActionActiveY !== true && isActionActiveX !== false){
        Animated.timing(swipe, {
          duration: 200,
          toValue: {
            x: directionX * 500,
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
    setCards((prevState) => prevState.slice(1));
    swipe.setValue({ x: 0, y: 0 });
  }, [swipe]);

  const handleChoice = useCallback((direction) => {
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
    <Background>
      <View style={styles.main}>
        <TopBarJobSeeker name={mock_jobseeker.name} />
        {cards.map((profile, index) => {
          const isFirst = index === 0;
          const dragHandlers = isFirst ? panResponder.panHandlers : {};

          return (
            <JobSeekerCard
              key={profile.id}
              profile={profile}
              isFirst={isFirst}
              swipe={swipe}
              tiltSign={tiltSign}
              {...dragHandlers}
            />
          );
        })}
        <View style={styles.control}>
          <DislikeButton onPress={() => handleChoice(-1)} />
          <View style={styles.spacing}>
            <SuperLikeButton onPress={() => handleChoice(0)}/>
          </View>
          <LikeButton onPress={() => handleChoice(1)} />
        </View>
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  control: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    marginTop: 10,
    zIndex: -1,
  },
  spacing: {
    paddingTop: 5,
    marginLeft: 50,
    marginRight: 50,
  },
});
