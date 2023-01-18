import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useStrapi } from 'hooks/strapi';
import { socket } from 'utils/socket';

import Layout from 'components/Layout/Layout';
import TitleText from 'components/Text/TitleText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from 'components/Card/CustomCard';
import QuestionCardApplication from 'components/Card/QuestionCard/QuestionCardApplication';
import CustomButton from 'components/Button/CustomButton';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    marginBottom: 60,
  },
  header: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: WINDOW.height * (WINDOW.height <= 700 ? 0.04 : 0.1),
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
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
});

const Cv = ({ navigation, route: { params: { userId, me, jobOfferId } } }) => {
  const { t } = useTranslation('cv');
  const { getFileUrl, create, findOne, update } = useStrapi();

  const [cvInformations, setCvInformations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [jobOffer, setJobOffer] = useState([]);

  const getInfoCv = async (endpoint, id) => {
    try {
      setLoading(true);
      const result = await findOne(endpoint, id);
      if (jobOfferId) {
        const _jobOffer = await findOne(
          `/${me ? 'job-seekers' : 'recruiters'}/job-offers`,
          jobOfferId
        );
        setJobOffer(_jobOffer);
      }
      setCvInformations(result);
      setLoading(false);
    } catch (e) {
      Alert.alert(t('error.getInfoCv.title'), t('error.getInfoCv.message'));
    }
  };

  const questionPressed = async (step, question) => {
    await update(
      '/recruiters/job-offers/applications',
      cvInformations?.jobSeekerApplications.find(jsa => jsa.jobOffer.id === jobOfferId)?.id
      , { status: 'pre_interview_viewed' }
    );
    navigation.navigate('RecordPage', {
      step,
      question,
      jobSeekerApplicationId: cvInformations?.jobSeekerApplications.find(jsa => jsa.jobOffer.id === jobOfferId)?.id,
    });
  };

  const handleSendTo = async () => {
    try {
      await update(
        '/recruiters/job-offers/applications',
        cvInformations?.jobSeekerApplications.find(jsa => jsa.jobOffer.id === jobOfferId)?.id
        , { status: 'accepted' }
      );
      await create('/messages/rooms', {
        uuid: uuidv4(),
        users: [userId],
      }).then(async messageRoom => {
        await socket.emit('messages:join', {
          roomId: messageRoom.id,
        });
        navigation.navigate('DiscussionPage', { messageRoomId: messageRoom.id });
      });
    } catch (e) {
      Alert.alert(t('error.messageRoom.title'), t('error.messageRoom.message'));
    }
  };

  const handleRefuse = async () => {
    try {
      await update(
        '/recruiters/job-offers/applications',
        cvInformations?.jobSeekerApplications.find(jsa => jsa.jobOffer.id === jobOfferId)?.id
        , { status: 'refused' }
      );
      navigation.navigate('HomePage');
    } catch (e) {
      Alert.alert(t('error.refuse.title'), t('error.refuse.message'));
    }
  };

  useEffect(async () => {
    if (me) {
      await getInfoCv('/job-seekers', 'me');
    } else if (!userId) {
      alert(t('errorNoId'));
      navigation.navigate('HomePage');
    } else {
      await getInfoCv('/recruiters/cvs', userId);
    }
  }, [userId]);

  return (
    <Layout
      type="wave"
      small
      backButton
      scrollable
      loading={loading}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <CustomAvatar
            uri={getFileUrl(cvInformations?.userInformation?.avatar, 'avatar')}
            size="large"
          />
          <Text style={styles.headerTitle}>
            {t('common:fullName', cvInformations?.userInformation)}
          </Text>
          <Text style={styles.headerCompany}>
            {`${cvInformations?.userInformation?.title}, ${cvInformations?.userInformation?.city}`}
          </Text>
        </View>
        <View>
          <TitleText style={styles.title}>{t('skills')}</TitleText>
          <View style={styles.skills}>
            {cvInformations?.userSkills?.map(userSkill => (
              <SkillCard
                key={userSkill.id}
                img={getFileUrl(userSkill.skill.icon, 'skill')}
                title={t(`common:skills.${userSkill.skill.name}`).replace('skills.', '')}
                subtitle={userSkill.skillLevel && t(`common:skillLevels.${userSkill.skillLevel.name}`)}
                size="normal"
                style={styles.skill}
              />
            ))}
          </View>
          <TitleText style={styles.title}>{t('experiences')}</TitleText>
          {!cvInformations?.experiences?.length && (
            <HelperText grey style={{ textAlign: 'center' }}>{t('common:noExperiences')}</HelperText>
          )}
          {cvInformations?.experiences?.map(experience => (
            <CustomCard key={experience.id}>
              {Object.entries(experience).map(([key, value]) => {
                if ('fromDate' === key || 'toDate' === key || 'createdAt' === key || 'updatedAt' === key) {
                  value = moment(value).format(t('common:dateFormat.shortDateOnly'));
                }
                return (
                  <View key={key} style={styles.detail}>
                    {(typeof value === 'string') && (
                      <>
                        {/*@todo weird stuff need to change it*/}
                        {(value.length < 25) ? (
                          <>
                            <Text style={styles.detailName}>
                              {t(`card.${key}`)}
                              &nbsp;:
                            </Text>
                            <View style={{ flex: 1, flexWrap: 'wrap' }}>
                              <Label textStyle={styles.detailLabel}>{value}</Label>
                            </View>
                          </>
                        ) : (
                          <View>
                            <Text style={styles.detailName}>Description:</Text>
                            <Text>{value}</Text>
                          </View>
                        )}
                      </>
                    )}
                  </View>
                );
              })}
            </CustomCard>
          ))}
          <TitleText style={styles.title}>{t('educations')}</TitleText>
          <View>
            {!cvInformations?.educations?.length && (
              <HelperText grey style={{ textAlign: 'center' }}>{t('common:noEducations')}</HelperText>
            )}
            {cvInformations?.educations?.map(education => (
              <CustomCard key={education.id}>
                {Object.entries(education).map(([key, value]) => {
                  if ('fromDate' === key || 'toDate' === key || 'createdAt' === key || 'updatedAt' === key) {
                    value = moment(value).format(t('common:dateFormat.shortDateOnly'));
                  }
                  return (
                    <View key={key} style={styles.detail}>
                      {/*@todo weird stuff need to change it*/}
                      {(typeof value === 'string') && (
                        <>
                          <Text style={styles.detailName}>
                            {t(`card.${key}`)}
                            &nbsp;:
                          </Text>
                          <View style={{ flex: 1, flexWrap: 'wrap' }}>
                            <Label textStyle={styles.detailLabel}>{value}</Label>
                          </View>
                        </>
                      )}
                    </View>
                  );
                })}
              </CustomCard>
            ))}
          </View>
          {!!jobOffer?.jobOfferQuestions?.length && (
            <View style={{ marginBottom: 70 }}>
              <TitleText style={styles.title}>Pré-entretien</TitleText>
              {jobOffer.jobOfferQuestions.map((question, i) => (
                <QuestionCardApplication
                  key={question.id}
                  t={t}
                  number={i + 1}
                  onPress={() => questionPressed(i + 1, question)}
                >
                  {question.text}
                </QuestionCardApplication>
              ))}
              <CustomButton onPress={handleSendTo} style={{ marginTop: 30 }}>
                {t('sendMessageTo', { name: cvInformations?.userInformation?.firstName })}
              </CustomButton>
              <CustomButton invertColor onPress={handleRefuse} style={{ marginTop: 15 }}>
                {t('refuse', { name: cvInformations?.userInformation?.firstName })}
              </CustomButton>
            </View>
          )}
        </View>
      </View>
    </Layout>
  );
};

export default Cv;