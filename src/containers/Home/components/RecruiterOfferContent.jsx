import React, { useState } from 'react';
import { Image, View, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Divider } from 'react-native-elements';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import { useContainerDimensions } from 'hooks/container';
import { useStrapi } from 'hooks/strapi';

import CustomButton from 'components/Button/CustomButton';
import SkillCard from 'components/Card/SkillCard';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import Label from 'components/Text/Label';

const styles = StyleSheet.create({
  container: {
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  headerWrapper: {
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  userAvatarWrapper: {
    width: 62,
    height: 62,
    borderWidth: 1,
    borderColor: COLORS.BLUE_LIGHT,
    borderRadius: 62,
    padding: 6,
    overflow: 'hidden',
    backgroundColor: COLORS.TRANSPARENT,
    marginRight: 10,
  },
  userAvatarWrapperSmall: {
    width: 42,
    height: 42,
  },
  userAvatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  userName: {
    textTransform: 'uppercase',
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.BLACK,
    marginBottom: 5,
  },
  userNameSmall: {
    marginBottom: 2,
  },
  userCity: {
    fontSize: 10,
    color: COLORS.GREY_MIDDLE,
  },
  userCitySmall: {
    marginRight: 10,
  },
  divider: {
    marginLeft: -15,
    marginRight: -15,
  },
  title: {
    marginBottom: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },
  description: {
    marginBottom: 10,
    fontSize: 13,
    color: COLORS.GREY_PLACEHORLDER,
  },
  info: {
    marginTop: 10,
    marginBottom: 10,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  detailName: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.BLACK,
    marginRight: 10,
  },
  footer: {
    marginTop: 10,
  },
  skillsTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.BLACK,
  },
  skills: {
    marginTop: 10,
    flexDirection: 'row',
  },
  skillsSpaceBetween: {
    justifyContent: 'space-between',
  },
  buttonWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonStyle: {
    height: 22,
    maxWidth: '100%',
    paddingLeft: '15%',
    paddingRight: '15%',
  },
  buttonTextStyle: {
    fontSize: 11,
  },
});

const JobSeekerOfferContent = ({ data }) => {
  const { t } = useTranslation('homePage');
  const navigation = useNavigation();
  const container = useContainerDimensions();
  const { getFileUrl } = useStrapi();

  const [isSmall, setIsSmall] = useState(false);

  const handleOnLayout = e => {
    if (e.nativeEvent.layout.height <= 450) {
      setIsSmall(true);
    }
  };

  const handleOpenDetails = id => () => {
    navigation.navigate('CvPage', { id });
  };

  return (
    <View style={styles.container} onLayout={handleOnLayout}>
      <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <View style={[styles.userAvatarWrapper, isSmall && styles.userAvatarWrapperSmall]}>
            <Image source={{ uri: getFileUrl(data.avatar, 'avatar') }} style={styles.userAvatar} />
          </View>
          <View>
            <Text style={[styles.userName, isSmall && styles.userNameSmall]}>
              {t('common:fullName', { firstName: data.firstName, lastName: data.lastName })}
            </Text>
            <View style={isSmall && { flexDirection: 'row' }}>
              <Text style={[styles.userCity, isSmall && styles.userCitySmall]}>
                {data.city}
              </Text>
              <Text style={styles.userCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={10} color={COLORS.GREY_MIDDLE} />
                {t('offerContent.distanceFromLocation', { distance: data.distanceFromLocation })}
              </Text>
            </View>
          </View>
        </View>
        <Divider color={COLORS.GREY_LIGHT_SHADE} style={styles.divider} />
      </View>
      <View>
        <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
          {data.title}
        </Text>
        <Text numberOfLines={isSmall ? 5 : 6} ellipsizeMode="tail" style={styles.description}>
          {data.description}
        </Text>
      </View>
      <View style={styles.info}>
        {data.education && (
          <View style={[styles.detail, { maxWidth: container.width - 130 }]}>
            <Text style={styles.detailName}>
              École actuelle:
            </Text>
            <Label>
              {data.education.school}
              &nbsp;
              -
              &nbsp;
              {data.education.title}
              &nbsp;
              (
              {data.education.domain}
              )
            </Label>
          </View>
        )}
        {data.experience && (
          <View style={[styles.detail, { maxWidth: container.width - 130 }]}>
            <Text style={styles.detailName}>
              Société actuelle:
            </Text>
            <Label>
              {data.experience.title}
              &nbsp;
              -
              &nbsp;
              {data.experience.company}
            </Label>
          </View>
        )}
        <View style={[styles.detail, { maxWidth: container.width - 130 }]}>
          <Text style={styles.detailName}>
            À postulé à l&apos;offre
          </Text>
          <Label>{data.job_offer?.title}</Label>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.skillsTitle}>
          {t('offerContent.skillsOfUser', { firstName: data.firstName, lastName: data.lastName })}
        </Text>
        <View style={[styles.skills, data.skills.length >= 6 && styles.skillsSpaceBetween]}>
          {data.skills.slice(0, 6).map(skill => (
            <SkillCard
              key={skill.id}
              img={getFileUrl(skill.logo, 'skill')}
              title={t(`common:skills.${skill.name}`).replace('skills.', '')}
              subtitle={skill.detail && t(`common:skills.details.${skill.detail}`).replace('skills.details.', '')}
              size={isSmall ? 'small' : 'normal'}
            />
          ))}
        </View>
        {data.skills.length > 6 && (
          <View style={[styles.skills, data.skills.length > 10 && styles.skillsSpaceBetween]}>
            {data.skills.slice(6, 10).map(skill => (
              <SkillCard
                key={skill.id}
                img={getFileUrl(skill.logo, 'skill')}
                title={t(`common:skills.${skill.name}`).replace('skills.', '')}
                subtitle={skill.detail && t(`common:skills.details.${skill.detail}`).replace('skills.details.', '')}
                size={isSmall ? 'small' : 'normal'}
              />
            ))}
            {data.skills.length > 10 && (
              <CustomTouchableOpacity onPress={handleOpenDetails(data.id)}>
                {isSmall ? (
                  <SkillCard title={`+${data.skills.length - 10}`} size="small" />
                ) : (
                  <SkillCard content={`+${data.skills.length - 10}`} />
                )}
              </CustomTouchableOpacity>
            )}
          </View>
        )}
        <View style={styles.buttonWrapper}>
          <CustomButton
            style={styles.buttonStyle}
            textStyle={styles.buttonTextStyle}
            onPress={handleOpenDetails(data.id)}
          >
            {t('offerContent.viewCv')}
          </CustomButton>
        </View>
      </View>
    </View>
  );
};

export default JobSeekerOfferContent;
