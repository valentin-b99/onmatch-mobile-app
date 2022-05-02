import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import WINDOW from 'constants/window';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';

import TitleText from 'components/Text/TitleText';
import Label from 'components/Text/Label';
import SkillCard from 'components/Card/SkillCard';
import CustomAvatar from '../../components/Avatar/CustomAvatar';
import CustomCard from '../../components/Card/CustomCard';
import { useStrapi } from '../../hooks/strapi';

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
    marginBottom: 10,
  },
});

const Cv = ({ navigation, route: { params: { id, me } } }) => {
  const { t } = useTranslation('offerPage');
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(false);
  const container = useContainerDimensions();
  const { request, getBaseUrl } = useStrapi();

  useEffect(() => {
    if (id) return;

    alert(t('errorNoId'));
    navigation.navigate('HomePage');
  }, [id]);

  const getInfoCv = async endpoint => {
    try {
      setLoading(true);
      const result = await request('GET', endpoint);
      setCv(result);
      setLoading(false);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (me) getInfoCv('job-seeker/me');
    else getInfoCv('recruiter/cvs/' + id);
  }, []);

  return (
    <Layout
      type="wave"
      medium
      backButton
      scrollable
      loading={loading}
    >
      <View style={[styles.container]} onLayout={container.handleOnLayout}>
        <View style={styles.header}>
          <CustomAvatar uri={cv && getBaseUrl() + cv.avatar} size="large" editable={me} onPress={() => alert('coming soon')} />
          <Text style={styles.headerTitle}>{`${cv && cv.firstName} ${cv && cv.lastName}`}</Text>
          <Text style={styles.headerCompany}>{`${cv && cv.title}, ${cv && cv.city}`}</Text>
        </View>
        <View>
          <TitleText style={styles.title}>Etudes</TitleText>
          {cv && cv.cv.educations.map(education => (
            <CustomCard key={education.id}>
              {Object.entries(education).map(([key, value]) => (
                <View key={key} style={styles.detail}>
                  {(typeof value === 'string') && (
                    <>
                      <Text style={styles.detailName}>
                        {key}
                        &nbsp;:
                      </Text>
                      <Label textStyle={styles.detailLabel}>{value}</Label>
                    </>
                  )
                  }
                </View>
              ))}
            </CustomCard>
          ))}
          <TitleText style={styles.title}>Formations</TitleText>
          {cv && cv.cv.experiences.map(experience => (
            <CustomCard key={experience.id}>
              {Object.entries(experience).map(([key, value]) => (
                <View key={key} style={styles.detail}>
                  {(typeof value === 'string') && (
                    <>
                      {(value.length < 25) ? (
                        <>
                          <Text style={styles.detailName}>
                            {key}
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
          <TitleText style={styles.title}>Compétences</TitleText>
          <View style={styles.skills}>
            {cv && cv.cv.skills.map(skill => (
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
        </View>
      </View>
    </Layout>
  );
};

export default Cv;