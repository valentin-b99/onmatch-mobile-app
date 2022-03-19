import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { FontAwesome, Fontisto } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import TextLogo from 'components/Logo/TextLogo';
import RoundedIconButton from 'components/Button/RoundedIconButton';
import CustomCard from 'components/Card/CustomCard';

import jobSeekerConnected from 'mockData/jobSeekerConnected';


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

  const cardHeight = container.heightFull - 10 - 10 - 54 - 45 - 30;
  // topBar.marginTop - topBar.marginBottom - Avatar size - RoundedIconButton size - buttonsBar.marginTop

  const handleDislike = () => {
    // TODO

    alert('coming soon');
  };

  const handleSuperlike = () => {
    // TODO

    alert('coming soon');
  };

  const handleLike = () => {
    // TODO

    alert('coming soon');
  };

  return (
    <Layout type="centeredOval" navigation={navigation}>
      <View style={[styles.container, { height: container.heightFull }]}>
        <View style={styles.topBar}>
          <CustomAvatar uri={jobSeekerConnected.avatar} onPress={() => alert('coming soon')} />
          <View style={styles.topBarText}>
            <TextLogo height={20} />
            <Text style={styles.username}>
              {jobSeekerConnected.firstName}
              &nbsp;
              {jobSeekerConnected.lastName}
            </Text>
          </View>
        </View>
        <View style={{ position: 'relative', height: cardHeight }}>
          <CustomCard
            shadow="strong"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: cardHeight }}
          >
            <Text>
              LOL
            </Text>
          </CustomCard>
        </View>
        <View style={styles.buttonsBar}>
          <RoundedIconButton
            name="thumbs-down"
            Library={FontAwesome}
            backgroundColor={COLORS.RED}
            onPress={handleDislike}
            buttonSize={45}
            iconSize={22}
            style={{ transform: [{ scaleX: -1 }] }}
          />
          <RoundedIconButton
            name="star"
            Library={Fontisto}
            backgroundColor={COLORS.WHITE}
            iconColor={COLORS.BLUE_LIGHT}
            onPress={handleSuperlike}
            buttonSize={30}
            iconSize={16}
          />
          <RoundedIconButton
            name="thumbs-up"
            Library={FontAwesome}
            backgroundColor={COLORS.GREEN}
            onPress={handleLike}
            buttonSize={45}
            iconSize={22}
          />
        </View>
      </View>
    </Layout>
  );
};

export default Home;
