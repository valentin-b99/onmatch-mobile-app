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
import { abbreviateNumber } from '../../utils/formatTools';
import Header from '../../components/Header/Header';

const styles = StyleSheet.create({
  container: {
    marginTop: WINDOW.height * 0.15,
    marginBottom: WINDOW.height * 0.07,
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
  const [loading, setLoading] = useState(false);
  const { request, getUrl, getUser } = useStrapi();
  const currentUser = getUser();


  // const offer = jobSeekerConnected.offersAvailable.find(oa => oa.id === id);
  const offerApplication = jobSeekerConnected.applications.find(a => a.offer_id === id);

  const questionPressed = (step, question, applicationId) => {
    navigation.navigate('RecordPage', {
      step: step,
      question: question,
      applicationId: applicationId,
    });
  };

  useEffect(() => {
    if (id) return;

    alert(t('errorNoId'));
    navigation.navigate('HomePage');
  }, [id]);

  const getOneApplication = async () => {
    try {
      setLoading(true);
      const result = await request('GET', `/job-seeker/job-offers/${id}`);
      const { status } = await request('GET', `/job-seeker/job-offers/${id}`);
      const { questions } = await request('GET', `/job-seeker/job-offers/${id}`);
      console.log('result: ' + JSON.stringify(result.questions));
      setOffer({ ...result, status: status, questions: questions });
      setLoading(false);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  const getOneOffer = async () => {
    try {
      setLoading(true);
      const result = await request('GET', `/recruiter/job-offers/${id}`);
      setOffer(result);
      setLoading(false);
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  useEffect(() => {
    if (currentUser?.type === 'job_seeker')
      getOneApplication();
    else
      getOneOffer();
  }, []);

  return (
    <Layout
      type="wave"
      avatar={getUrl(currentUser?.avatar?.[0]?.url)}
      onPressAvatar={() => alert('coming soon')}
      backButton
      medium
      scrollable
      loading={loading}
    >
      <Header
        subtitle={offer?.title}
        logoAsTitle={false}
        helper={offer?.company?.name}
        title={false}
        style={{ alignItems: 'center' }}
        subtitleStyle={{ textAlign: 'center' }}
      />
      <Text style={[styles.headerStatus, STATUS_MAPPING[offer?.status]]}>
        {offer?.status && t(`common:applicationStatus.${offer?.status}`)}
      </Text>
      <View style={styles.container}>
        <View>
          {offer?.updated_at ? (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusViewedAt', {
                date: dateFromNow(offer?.updated_at, t, LONG_DATE_HOUR, true),
              })}
            </Text>
          ) : offerApplication && (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusNoViewed')}
            </Text>
          )}
          <View style={styles.companyInfo}>
            <View style={styles.companyLogoWrapper}>
              <Image source={{ uri: getUrl(offer?.company?.logo?.url) }} style={styles.companyLogo}/>
            </View>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.companyCity}>
                {`${offer?.company?.city}, ${offer?.company?.country}`}
              </Text>
              <Text style={styles.companyCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={12} color={COLORS.DARK_GREY}/>
                ~
                {/*{offer && offer.company.distanceFromLocation}*/}
              </Text>
            </View>
          </View>
          <TitleText style={styles.title}>Description du poste</TitleText>
          <HelperText>{offer?.description}</HelperText>
          <TitleText style={styles.title}>Détails du poste</TitleText>

          {offer && Object.entries(offer?.details).slice(0, 3).map(([key, values]) => (
            <View key={values.id} style={styles.detail}>
              <Text style={styles.detailName}>
                {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.${key}`) })}
              </Text>
              {/* TODO translate */}
              {values.map(value => value.name ? (
                <Label key={value}>{value.name}</Label>
              ) : (
                <Label key={value}>
                  {t('common:salary', { min: abbreviateNumber(value.min), max: abbreviateNumber(value.max) })}
                </Label>
              ))}
            </View>
          ))}
          <TitleText style={styles.title}>Compétences</TitleText>
          <View style={styles.skills}>
            {offer?.job_skills.map(skill => (
              <SkillCard
                key={skill.id}
                img={getUrl(skill.icon.url)}
                title={skill.name}
                size="normal"
                style={styles.skill}
              />
            ))}
          </View>
          <TitleText style={styles.title}>Pré-entretien</TitleText>
          {offer?.questions.map(({ id, text }, i) => (
            <QuestionCardApplication
              key={id}
              t={t}
              number={i + 1}
              onPress={() => {
                questionPressed(i + 1, { id, text }, offer.id);
              }}
            >
              {text}
            </QuestionCardApplication>
          ))}
        </View>
      </View>
    </Layout>
  );
};

export default Offer;