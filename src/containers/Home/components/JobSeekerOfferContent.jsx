import React, { useState } from 'react';
import { Image, View, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Divider } from 'react-native-elements';
// import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';
import { abbreviateNumber } from 'utils/formatTools';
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
  companyLogoWrapper: {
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
  companyLogoWrapperSmall: {
    width: 42,
    height: 42,
  },
  companyLogo: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  companyName: {
    textTransform: 'uppercase',
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.BLACK,
    marginBottom: 5,
  },
  companyNameSmall: {
    marginBottom: 2,
  },
  companyCity: {
    fontSize: 10,
    color: COLORS.GREY_MIDDLE,
  },
  companyCitySmall: {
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
    color: COLORS.GREY_PLACEHOLDER,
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
    alignItems: 'flex-start',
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
  const { getFileUrl } = useStrapi();

  const [isSmall, setIsSmall] = useState(false);

  const handleOnLayout = e => {
    if (e.nativeEvent.layout.height <= 450) {
      setIsSmall(true);
    }
  };

  const handleOpenDetails = id => () => {
    navigation.navigate('OfferPage', { id, preview: true });
  };

  return (
    <View style={styles.container} onLayout={handleOnLayout}>
      <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <View style={[styles.companyLogoWrapper, isSmall && styles.companyLogoWrapperSmall]}>
            <Image source={{ uri: getFileUrl(data.company.logo, 'company') }} style={styles.companyLogo} />
          </View>
          <View>
            <Text style={[styles.companyName, isSmall && styles.companyNameSmall]}>
              {data.company.name}
            </Text>
            <View style={isSmall && { flexDirection: 'row' }}>
              <Text style={[styles.companyCity, isSmall && styles.companyCitySmall]}>
                {data.company.city}
              </Text>
              {/* TODO
              <Text style={styles.companyCity}>
                <MaterialCommunityIcons name="map-marker-outline" size={10} color={COLORS.GREY_MIDDLE} />
                {t('offerContent.distanceFromLocation', { distance: data.distanceFromLocation })}
              </Text>
              */}
            </View>
          </View>
        </View>
        <Divider color={COLORS.GREY_LIGHT_SHADE} style={styles.divider} />
      </View>
      <View>
        <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
          {data.title}
        </Text>
        <Text numberOfLines={4} ellipsizeMode="tail" style={styles.description}>
          {data.description}
        </Text>
      </View>
      <View style={styles.info}>
        <View style={styles.detail}>
          <Text style={styles.detailName}>
            {t('offerContent.detailName', { name: t('offerContent.detailsNameList.jobContracts') })}
          </Text>
          {data.jobContracts.slice(0, isSmall ? 1 : 2).map(jobContract => (
            <Label key={jobContract.id}>{t(`common:contracts.${jobContract.name}`)}</Label>
          ))}
          {data.jobContracts.length > (isSmall ? 1 : 2) && (
            <Label>
              +
              {data.jobContracts.length - (isSmall ? 1 : 2)}
            </Label>
          )}
        </View>
        <View style={styles.detail}>
          <Text style={styles.detailName}>
            {t('offerContent.detailName', { name: t('offerContent.detailsNameList.educations') })}
          </Text>
          <Label>{data.educationsRequired}</Label>
        </View>
        {!isSmall ? (
          <>
            <View style={styles.detail}>
              <Text style={styles.detailName}>
                {t('offerContent.detailName', { name: t('offerContent.detailsNameList.experiences') })}
              </Text>
              <Label>{data.experiencesRequired}</Label>
            </View>
            <View style={styles.detail}>
              <Text style={styles.detailName}>
                {t('offerContent.detailName', { name: t('offerContent.detailsNameList.jobPositionTakings') })}
              </Text>
              {data.jobPositionTakings.slice(0, isSmall ? 1 : 2).map(jobPositionTaking => (
                <Label key={jobPositionTaking.id}>{t(`common:jobPositionTakings.${jobPositionTaking.name}`)}</Label>
              ))}
              {data.jobPositionTakings.length > (isSmall ? 1 : 2) && (
                <Label>
                  +
                  {data.jobPositionTakings.length - (isSmall ? 1 : 2)}
                </Label>
              )}
            </View>
            <View style={styles.detail}>
              <Text style={styles.detailName}>
                {t('offerContent.detailName', { name: t('offerContent.detailsNameList.jobSalary') })}
              </Text>
              <Label>
                {t('common:salary', {
                  min: abbreviateNumber(data.jobSalary?.min),
                  max: abbreviateNumber(data.jobSalary?.max),
                })}
              </Label>
            </View>
          </>
        ) : (
          <CustomTouchableOpacity onPressIn={handleOpenDetails(data.id)}>
            <Text style={[styles.detailName, { marginTop: 5 }]}>
              {t('offerContent.detailsMore', { number: 3 })}
            </Text>
          </CustomTouchableOpacity>
        ) }
      </View>
      <View style={styles.footer}>
        <Text style={styles.skillsTitle}>
          {t('offerContent.skillsRequired')}
        </Text>
        <View style={[styles.skills, data.jobOfferSkills.length > 5 && styles.skillsSpaceBetween]}>
          {data.jobOfferSkills.slice(0, 5).map(jobOfferSkill => (
            <SkillCard
              key={jobOfferSkill.id}
              img={getFileUrl(jobOfferSkill.skill?.icon, 'skill')}
              title={t(`common:skills.${jobOfferSkill.skill?.name}`).replace('skills.', '')}
              subtitle={jobOfferSkill.skillLevel && t(`common:skillLevels.${jobOfferSkill.skillLevel.name}`)}
              size={isSmall ? 'small' : 'normal'}
            />
          ))}
          {data.jobOfferSkills.length > 5 && (
            <CustomTouchableOpacity onPressIn={handleOpenDetails(data.id)}>
              {isSmall ? (
                <SkillCard title={`+${data.jobOfferSkills.length - 5}`} size="small" />
              ) : (
                <SkillCard content={`+${data.jobOfferSkills.length - 5}`} />
              )}
            </CustomTouchableOpacity>
          )}
        </View>
        <View style={styles.buttonWrapper}>
          <CustomButton
            style={styles.buttonStyle}
            textStyle={styles.buttonTextStyle}
            onPressIn={handleOpenDetails(data.id)}
          >
            {t('offerContent.knowMore')}
          </CustomButton>
        </View>
      </View>
    </View>
  );
};

export default JobSeekerOfferContent;