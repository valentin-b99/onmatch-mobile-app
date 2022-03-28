import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import COLORS from 'constants/colors';
import WINDOW from 'constants/window';
import Layout from '../../components/Layout/Layout';
import CustomAvatar from '../../components/Avatar/CustomAvatar';

import JobSeekerConnected from '../../mockData/jobSeekerConnected';
import moment from 'moment';
import RoundedIconButton from '../../components/Button/RoundedIconButton';
import { Entypo, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useContainerDimensions } from '../../hooks/container';
import OfferCard from '../../components/Card/OfferCard';
import MessageCard from '../../components/Card/MessageCard';
import { useTranslation } from 'react-i18next';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  header: {
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: WINDOW.height / 2,
    marginBottom: 50,
  },
  text: {
    fontSize: 22,
    color: COLORS.WHITE,
    fontWeight: 'bold',
    marginTop: 10,
  },
  name: {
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
  titleButton: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontWeight: '500',
  },
  bottomContainer: {
    flexDirection: 'column',
    alignSelf: 'flex-start',
    textAlign: 'left',
    width: '100%',
  },
  bottomText: {
    fontWeight: '500',
  },
});

const Profil = ({ isRecruiter = false }) => {
  const container = useContainerDimensions();
  const { t } = useTranslation('offerPage');

  return (
    <Layout type="wave" large scrollable>
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <Text style={styles.text}>Bienvenue sur ton profil!</Text>
          <View style={{ alignItems: 'center' }}>
            <CustomAvatar
              uri={JobSeekerConnected.avatar}
              editable
              size="large"
              onPress={() => alert('coming soon')}/>
            <Text style={styles.name}>{JobSeekerConnected.firstName + ' ' + JobSeekerConnected.lastName}</Text>
            <Text style={styles.sub}>
              {moment().diff(JobSeekerConnected.age, 'years') + ' ans, ' + JobSeekerConnected.title}
            </Text>
          </View>
          <View style={styles.buttonBox}>
            <View>
              <RoundedIconButton
                name="gear"
                Library={FontAwesome}
                backgroundColor={COLORS.TRANSPARENT}
                buttonSize={75}
                iconSize={75}
                style={{ transform: [{ scaleX: -1 }] }}
                onPress={() => alert('coming soon')}
              />
              <Text style={styles.titleButton}>Paramètres</Text>
            </View>
            {!isRecruiter && (<View>
              <RoundedIconButton
                name="eye"
                Library={MaterialCommunityIcons}
                backgroundColor={COLORS.TRANSPARENT}
                buttonSize={75}
                iconSize={75}
                style={{ transform: [{ scaleX: -1 }] }}
                onPress={() => alert('coming soon')}
              />
              <Text style={styles.titleButton}>CV</Text>
            </View>)}
            <View>
              <RoundedIconButton
                name="shield"
                Library={MaterialCommunityIcons}
                backgroundColor={COLORS.TRANSPARENT}
                buttonSize={75}
                iconSize={75}
                style={{ transform: [{ scaleX: -1 }] }}
                onPress={() => alert('coming soon')}
              />
              <Text style={styles.titleButton}>Abonnement</Text>
            </View>
          </View>
        </View>
        <View style={styles.bottomContainer}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.bottomText}>
              {isRecruiter ? 'Dernières candaditures' : 'Dernières offres d\'emploi'}
            </Text>
            <Entypo name="arrow-long-right" size={16} color={COLORS.BLUE_LIGHT} onPress={() => alert('coming soon')}/>
          </View>
          <OfferCard
            t={t}
            key={JobSeekerConnected.offersAvailable[0].id}
            title={JobSeekerConnected.offersAvailable[0].title}
            logo={JobSeekerConnected.offersAvailable[0].company.logo}
            isRecruiter={isRecruiter}
            onPress={() => alert('coming soon')}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.bottomText}>Derniers messages</Text>
            <Entypo name="arrow-long-right" size={16} color={COLORS.BLUE_LIGHT} onPress={() => alert('coming soon')}/>
          </View>
          <MessageCard
            t={t}
            key={JobSeekerConnected.offersAvailable[0].id}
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

export default Profil;