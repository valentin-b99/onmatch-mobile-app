import React, { useEffect } from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { STATUS_MAPPING } from 'components/Card/OfferCard';
import TitleText from 'components/Text/TitleText';
import DateFromNowText from 'components/Text/DateFromNowText';
import HelperText from 'components/Text/HelperText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import QuestionCardApplication from 'components/Card/QuestionCard/QuestionCardApplication';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: WINDOW.height * (WINDOW.height <= 700 ? 0.07 : 0.1),
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.WHITE,
    marginBottom: 4,
  },
  headerCompany: {
    fontSize: 18,
    color: COLORS.WHITE,
    marginBottom: 10,
  },
  headerStatus: {
    fontSize: 20,
    fontWeight: '700',
  },
  recruiterStatus: {
    fontSize: 12,
    color: COLORS.GREY_MIDDLE,
    textAlign: 'center',
    marginBottom: 15,
  },
  companyInfo: {
    flexDirection: 'row',
  },
  companyLogoWrapper: {
    width: 72,
    height: 72,
    borderWidth: 1,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 72,
    padding: 8,
    overflow: 'hidden',
    backgroundColor: COLORS.TRANSPARENT,
    marginRight: 10,
  },
  companyLogo: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  companyCity: {
    color: COLORS.DARK_GREY,
  },
  title: {
    marginTop: 20,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  detailName: {
    fontWeight: '500',
    color: COLORS.BLACK,
    marginRight: 20,
  },
  detailLabel: {
    fontSize: 12,
  },
  skills: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    flexWrap: 'wrap',
  },
  skill: {
    marginBottom: 10,
  },
});

const Offer = ({ navigation, route: { params: { id } } }) => {
  const container = useContainerDimensions();

  const offer = jobSeekerConnected.offersAvailable.find(oa => oa.id === id);
  const offerApplication = jobSeekerConnected.applications.find(a => a.offer_id === id);

  useEffect(() => {
    if (id) return;

    alert('Oops, aucun id fourni...');
    navigation.navigate('HomePage');
  }, [id]);

  return (
    <Layout
      type="wave"
      avatar={jobSeekerConnected.avatar}
      onPressAvatar={() => alert('coming soon')}
      backButton
      scrollable
    >
      <View style={[styles.container, { height: container.height }]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{offer.title}</Text>
          <Text style={styles.headerCompany}>{offer.company.name}</Text>
          <Text style={[styles.headerStatus, STATUS_MAPPING[offerApplication?.status]?.style]}>
            {STATUS_MAPPING[offerApplication?.status]?.text}
          </Text>
        </View>
        <View>
          {offerApplication?.recruiter_viewed_at ? (
            <Text style={styles.recruiterStatus}>
              Le recruteur a visionné votre candidature pour la dernière fois&nbsp;
              <DateFromNowText date={offerApplication.recruiter_viewed_at} lowerCaseFistLetter />
            </Text>
          ) : offerApplication && (
            <Text style={styles.recruiterStatus}>
              Le recruteur n&apos;a pas encore visionné votre candidature.
            </Text>
          )}
          <View style={styles.companyInfo}>
            <View style={styles.companyLogoWrapper}>
              <Image source={{ uri: offer.company.logo }} style={styles.companyLogo} />
            </View>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.companyCity}>
                {offer.company.address}
              </Text>
              <Text style={styles.companyCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={12} color={COLORS.DARK_GREY} />
                ~
                {offer.company.distanceFromLocation}
              </Text>
            </View>
          </View>
          <TitleText style={styles.title}>Description du poste</TitleText>
          <HelperText>{offer.description}</HelperText>
          <TitleText style={styles.title}>Détails du poste</TitleText>
          {Object.entries(offer.details).map(([key, value]) => (
            <View key={key} style={styles.detail}>
              <Text style={styles.detailName}>
                {key}
              &nbsp;:
              </Text>
              <Label textStyle={styles.detailLabel}>{value}</Label>
            </View>
          ))}
          <TitleText style={styles.title}>Compétences</TitleText>
          <View style={styles.skills}>
            {offer.skills.map(skill => (
              <SkillCard
                key={skill.id}
                img={skill.logo}
                title={skill.name}
                subtitle={skill.detail}
                size="normal"
                style={styles.skill}
              />
            ))}
          </View>
          <TitleText style={styles.title}>Pré-entretien</TitleText>
          {offer.preInterviewQuestions.map((question, i) => (
            <QuestionCardApplication key={question.id} number={i + 1} onPress={() => alert('coming soon')}>
              {question.question}
            </QuestionCardApplication>
          ))}
        </View>
      </View>
    </Layout>
  );
};

export default Offer;