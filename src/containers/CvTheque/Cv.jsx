import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import Layout from 'components/Layout/Layout';
import TitleText from 'components/Text/TitleText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from 'components/Card/CustomCard';
import QuestionCardApplication from 'components/Card/QuestionCard/QuestionCardApplication';
import CustomButton from 'components/Button/CustomButton';

import { useStrapi } from 'hooks/strapi';
import ErrorModal from '../../components/Modal/ErrorModal';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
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
    flexWrap: 'wrap',
  },
  skill: {
    marginBottom: 50,
  },
});

const Cv = ({ navigation, route: { params: { id, me, jobApplication, jobApplicationId } } }) => {
  const { t } = useTranslation('cv');
  const currentUser = getUser();

  const [cvInformations, setCvInformations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([false, null]);
  const [error, setError] = useState([{}, false]);

  const { getUrl, getUser, create, findOne } = useStrapi();

  useEffect(() => {
    if (id) return;

    alert(t('errorNoId'));
    navigation.navigate('HomePage');
  }, [id]);

  const getInfoCv = async (endpoint, id) => {
    try {
      setLoading(true);
      const result = await findOne(endpoint, id);
      if (jobApplication) {
        const { questions } = await findOne('/job-seeker/job-offers/', jobApplicationId);
        setQuestions([true, questions]);
      }
      setCvInformations(result);
      setLoading(false);
    } catch (e) {
      setError(e);
    }
  };

  const questionPressed = (step, question, applicationId) => {
    navigation.navigate('RecordPage', {
      step: step,
      question: question,
      applicationId: applicationId,
    });
  };

  const handleSendTo = async () => {
    try {
      await create('message-rooms', {
        uuid: id.toString() + '-' + currentUser.user.id.toString(),
        users: [
          id,
          currentUser.user.id,
        ],
      }).then(() => {
        navigation.navigate('MessageListPage');
      });
    } catch (e) {
      navigation.navigate('MessageListPage');
    }
  };

  useEffect(async () => {
    if (me) {
      await getInfoCv('job-seeker', 'me');
    } else {
      await getInfoCv('recruiter/cvs', id);
    }
  }, []);

  return (
    <Layout
      type="wave"
      medium
      backButton
      scrollable
      loading={loading}
    >
      <ErrorModal t={t} error={error} isVisible={error[1]} onCancelPress={() => setError(['', false])} />
      <View style={styles.container}>
        <View style={styles.header}>
          <CustomAvatar
            uri={getUrl(cvInformations?.avatar)}
            size="large"
            editable={me}
            onPress={() => alert('coming soon')}
          />
          <Text style={styles.headerTitle}>
            {t('common:fullName', { firstName: cvInformations?.firstName, lastName: cvInformations?.lastName })}
          </Text>
          <Text style={styles.headerCompany}>{`${cvInformations?.title}, ${cvInformations?.city}`}</Text>
        </View>
        <View>
          <TitleText style={styles.title}>{t('educations')}</TitleText>
          {cvInformations?.cv.educations.map(education => (
            <CustomCard key={education.id}>
              {Object.entries(education).map(([key, value]) => (
                <View key={key} style={styles.detail}>
                  {/*@todo weird stuff need to change it*/}
                  {(typeof value === 'string') && (
                    <>
                      <Text style={styles.detailName}>
                        {t(`card.${key}`)}
                        &nbsp;:
                      </Text>
                      <Label textStyle={styles.detailLabel}>{value}</Label>
                    </>
                  )}
                </View>
              ))}
            </CustomCard>
          ))}
          <TitleText style={styles.title}>{t('experiences')}</TitleText>
          {cvInformations?.cv.experiences.map(experience => (
            <CustomCard key={experience.id}>
              {Object.entries(experience).map(([key, value]) => (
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
                          <Label textStyle={styles.detailLabel}>{value}</Label>
                        </>
                      ) : (
                        <View>
                          <Text style={styles.detailName}>Description:</Text>
                          <Text>{value}</Text>
                        </View>
                      )
                      }
                    </>
                  )
                  }
                </View>
              ))}
            </CustomCard>
          ))}
          <TitleText style={styles.title}>{t('skills')}</TitleText>
          <View style={styles.skills}>
            {cvInformations?.cv.skills.map(skill => (
              <SkillCard
                key={skill.id}
                img={getUrl(skill.logo)}
                title={skill.name}
                subtitle={skill.detail}
                size="normal"
                style={styles.skill}
              />
            ))}
          </View>
          {questions[0] && <View style={{ marginBottom: 70 }}>
            <TitleText style={styles.title}>Pré-entretien</TitleText>
            {questions[1]?.map(({ id, text }, i) => (
              <QuestionCardApplication
                key={id}
                t={t}
                number={i + 1}
                onPress={() => {
                  questionPressed(i + 1, { id, text }, id);
                }}
              >
                {text}
              </QuestionCardApplication>
            ))}
            <CustomButton
              onPress={handleSendTo}>
              {t('sendMessageTo', { name: cvInformations?.firstName })}
            </CustomButton>
            <CustomButton
              invertColor
              onPress={() => null}>
              {t('refuse', { name: cvInformations?.firstName })}
            </CustomButton>
          </View>}
        </View>
      </View>
    </Layout>
  );
};

export default Cv;