import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';

import jobSeekerConnected from 'mockData/jobSeekerConnected';
import { STATUS_MAPPING } from 'components/Card/OfferCard';
import TitleText from 'components/Text/TitleText';
import { dateFromNow, LONG_DATE_HOUR } from 'components/Text/DateFromNowText';
import HelperText from 'components/Text/HelperText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import QuestionCardApplication from 'components/Card/QuestionCard/QuestionCardApplication';
import { useStrapi } from '../../hooks/strapi';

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
  const { t } = useTranslation('offerPage');
  const container = useContainerDimensions();
  const [offer, setOffer] = useState(null);
  const { request } = useStrapi();

  // const offer = jobSeekerConnected.offersAvailable.find(oa => oa.id === id);
  const offerApplication = jobSeekerConnected.applications.find(a => a.offer_id === id);

  const questionPressed = (step, question) => {
    navigation.navigate('RecordPage', {
      step: step,
      question: question,
    });
  };

  useEffect(() => {
    if (id) return;

    alert(t('errorNoId'));
    navigation.navigate('HomePage');
  }, [id]);

  const getOneApplication = async () => {
    try {
      const result = await request('GET', `/job-seeker/applications/${id}`);
      console.error(result);
      setOffer(result);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(() => {
    getOneApplication();
  }, []);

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
          <Text style={styles.headerTitle}>{offer && offer.job_offer.title}</Text>
          <Text style={styles.headerCompany}>{offer && offer.name}</Text>
          <Text style={[styles.headerStatus, STATUS_MAPPING[offerApplication?.status]]}>
            {offerApplication?.status && t(`common:applicationStatus.${offerApplication?.status}`)}
          </Text>
        </View>
        <View>
          {offerApplication?.recruiter_viewed_at ? (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusViewedAt', {
                date: dateFromNow(offerApplication.recruiter_viewed_at, t, LONG_DATE_HOUR, true),
              })}
            </Text>
          ) : offerApplication && (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusNoViewed')}
            </Text>
          )}
          <View style={styles.companyInfo}>
            <View style={styles.companyLogoWrapper}>
              <Image source={{ uri: offer && offer.logo.url }} style={styles.companyLogo}/>
            </View>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.companyCity}>
                {/*{offer && offer.company.address}*/}
              </Text>
              <Text style={styles.companyCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={12} color={COLORS.DARK_GREY}/>
                ~
                {/*{offer && offer.company.distanceFromLocation}*/}
              </Text>
            </View>
          </View>
          <TitleText style={styles.title}>Description du poste</TitleText>
          {/*<HelperText>{offer && offer.job_offer.description}</HelperText>*/}
          <TitleText style={styles.title}>Détails du poste</TitleText>
          {/*{Object.entries(offer.details).map(([key, value]) => (*/}
          {/*  <View key={key} style={styles.detail}>*/}
          {/*    <Text style={styles.detailName}>*/}
          {/*      {key}*/}
          {/*      &nbsp;:*/}
          {/*    </Text>*/}
          {/*    <Label textStyle={styles.detailLabel}>{value}</Label>*/}
          {/*  </View>*/}
          {/*))}*/}
          <TitleText style={styles.title}>Compétences</TitleText>
          <View style={styles.skills}>
            {/*{offer.skills.map(skill => (*/}
            {/*  <SkillCard*/}
            {/*    key={skill.id}*/}
            {/*    img={skill.logo}*/}
            {/*    title={skill.name}*/}
            {/*    subtitle={skill.detail}*/}
            {/*    size="normal"*/}
            {/*    style={styles.skill}*/}
            {/*  />*/}
            {/*))}*/}
          </View>
          <TitleText style={styles.title}>Pré-entretien</TitleText>
          {/*{offer.preInterviewQuestions.map((question, i) => (*/}
          {/*  <QuestionCardApplication*/}
          {/*    key={question.id}*/}
          {/*    t={t}*/}
          {/*    number={i + 1}*/}
          {/*    onPress={() => {*/}
          {/*      questionPressed(i + 1, question.question)*/}
          {/*    }}*/}
          {/*  >*/}
          {/*    {question.question}*/}
          {/*  </QuestionCardApplication>*/}
          {/*))}*/}
        </View>
      </View>
    </Layout>
  );
};

export default Offer;