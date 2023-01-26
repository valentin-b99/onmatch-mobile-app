import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, Image, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';

import { abbreviateNumber } from 'utils/formatTools';

import Layout from 'components/Layout/Layout';
import { STATUS_MAPPING } from 'components/Card/OfferCard';
import TitleText from 'components/Text/TitleText';
import { dateFromNow, LONG_DATE_HOUR } from 'components/Text/DateFromNowText';
import HelperText from 'components/Text/HelperText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import QuestionCardApplication from 'components/Card/QuestionCard/QuestionCardApplication';
import Header from 'components/Header/Header';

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
    textAlign: 'center',
    marginBottom: 10,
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
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  detailName: {
    fontWeight: '500',
    color: COLORS.BLACK,
    marginRight: 20,
  },
  detailLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    width: '60%',
  },
  skills: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  skill: {
    marginBottom: 10,
  },
});

const Offer = ({ navigation, route: { params: { id, preview } } }) => {
  const { t } = useTranslation('offerPage');
  const { findOne, getFileUrl, getUser } = useStrapi();
  const currentUser = getUser();

  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(false);

  const questionPressed = (step, question) => {
    navigation.navigate('RecordPage', {
      step,
      question,
      jobSeekerApplicationId: offer.jobSeekerApplications[0]?.id,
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
      const offer = await findOne('/job-seekers/job-offers', id);

      setOffer(offer);
      setLoading(false);
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getOneApplication.title'), t('error.getOneApplication.message'));
    }
  };

  const getOneOffer = async () => {
    try {
      setLoading(true);
      const offer = await findOne('/recruiters/job-offers', id);
      setOffer(offer);
      setLoading(false);
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.getOneOffer.title'), t('error.getOneOffer.message'));
    }
  };

  useEffect(async () => {
    if (currentUser?.type === 'job_seeker') {
      await getOneApplication();
    } else {
      await getOneOffer();
    }
  }, [id]);

  return (
    <Layout
      type="wave"
      avatar={getFileUrl(currentUser?.userInformation?.avatar, 'avatar')}
      onPressAvatar={() => navigation.navigate('ProfilePage')}
      backButton
      small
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
      <View style={styles.container}>
        <View>
          {offer?.jobSeekerApplications?.[0] && (
            <Text style={[styles.headerStatus, STATUS_MAPPING[offer.jobSeekerApplications[0].status]]}>
              {t(`common:applicationStatus.${offer.jobSeekerApplications[0].status}`)}
            </Text>
          )}
          {offer?.jobSeekerApplications?.[0]?.status === 'pre_interview_viewed' ? (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusViewedAt', {
                date: dateFromNow(offer?.updatedAt, t, LONG_DATE_HOUR, true),
              })}
            </Text>
          ) : offer?.jobSeekerApplications?.[0] && (
            <Text style={styles.recruiterStatus}>
              {t('recruiterStatusNoViewed')}
            </Text>
          )}
          <View style={styles.companyInfo}>
            <View style={styles.companyLogoWrapper}>
              <Image source={{ uri: getFileUrl(offer?.company?.logo, 'company') }} style={styles.companyLogo} />
            </View>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={styles.companyCity}>
                {`${offer?.company?.city}, ${offer?.company?.country}`}
              </Text>
              <Text style={styles.companyCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={12} color={COLORS.DARK_GREY} />
                ~
              </Text>
            </View>
          </View>
          <TitleText style={styles.title}>{t('jobDetails')}</TitleText>
          {offer?.jobSalary && <View style={styles.detail}>
            <Text style={styles.detailName}>
              {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.jobSalary`) })}
            </Text>
            <View style={styles.detailLabel}>
              <Label>
                {t('common:salary', {
                  min: abbreviateNumber(offer.jobSalary.min),
                  max: abbreviateNumber(offer.jobSalary.max),
                })}
              </Label>
            </View>
          </View>}
          {offer?.jobContracts && <View style={styles.detail}>
            <Text style={styles.detailName}>
              {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.jobContracts`) })}
            </Text>
            <View style={styles.detailLabel}>
              {offer && offer.jobContracts.map(
                contract => <Label key={contract.id}>{t(`common:contracts.${contract.name}`)}</Label>
              )}
            </View>
          </View>}
          {offer?.jobPositionTakings && <View style={styles.detail}>
            <Text style={styles.detailName}>
              {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.jobPositionTakings`) })}
            </Text>
            <View style={styles.detailLabel}>
              {offer?.jobPositionTakings.map(jobPositionTaking => (
                <Label key={jobPositionTaking.id}>{t(`common:jobPositionTakings.${jobPositionTaking.name}`)}</Label>
              ))}
            </View>
          </View>}
          {offer?.experiencesRequired && <View style={styles.detail}>
            <Text style={styles.detailName}>
              {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.experiences`) })}
            </Text>
            <View style={styles.detailLabel}>
              <Label>{offer.experiencesRequired}</Label>
            </View>
          </View>}
          {offer?.educationsRequired && <View style={styles.detail}>
            <Text style={styles.detailName}>
              {t('offerContent.detailName', { name: t(`offerContent.detailsNameList.educations`) })}
            </Text>
            <View style={styles.detailLabel}>
              <Label>{offer.educationsRequired}</Label>
            </View>
          </View>}
          <TitleText style={styles.title}>{t('jobSkills')}</TitleText>
          <View style={styles.skills}>
            {offer?.jobOfferSkills.map(jobOfferSkill => (
              <SkillCard
                key={jobOfferSkill.id}
                img={getFileUrl(jobOfferSkill.skill.icon, 'skill')}
                title={t(`common:skills.${jobOfferSkill.skill.name}`).replace('skills.', '')}
                subtitle={jobOfferSkill.skillLevel && t(`common:skillLevels.${jobOfferSkill.skillLevel.name}`)}
                size="normal"
                style={styles.skill}
              />
            ))}
          </View>
          <TitleText style={styles.title}>{t('jobDescription')}</TitleText>
          <HelperText>{offer?.description}</HelperText>
          <TitleText style={styles.title}>{t('preInterview')}</TitleText>
          {offer?.jobOfferQuestions.map(({ id, text }, i) => (
            <QuestionCardApplication
              key={id}
              t={t}
              number={i + 1}
              onPress={!preview && currentUser?.type === 'job_seeker'
                ? () => questionPressed(i + 1, { id, text })
                : undefined
              }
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