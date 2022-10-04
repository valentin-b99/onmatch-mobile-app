import React from 'react';
import { Entypo } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { Icon } from 'react-native-elements';
import { useTranslation } from 'react-i18next';

import CustomCard from 'components/Card/CustomCard';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import SkillCard from 'components/Card/SkillCard';

import COLORS from 'constants/colors';
import jobSeekerConnected from 'mockData/jobSeekerConnected';

import { useStrapi } from 'hooks/strapi';

const styles = StyleSheet.create({
  iconStatus: {
    position: 'absolute',
    top: 10,
    right: 15,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 8,
  },
  details: {
    marginLeft: 14,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.DARK_GREY,
    marginBottom: 3,
  },
  bottomLine: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  prof: {
    fontSize: 12,
    color: COLORS.DARK_GREY,
    marginBottom: 3,
  },
  skillsTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.BLACK,
  },
  skills: {
    flexDirection: 'row',
  },
});


/**
 * This is the card of message used in the messages list for job seeker & recruiter
 *
 * @param {string} firstName - Define if the name of the contact.
 * @param {string} lastName - Define if the last name of the contact.
 * @param {string} avatar - Define the avatar's uri of the contact.
 * @param {string} avatarStatus - Define the contact status.
 *                                Choices avatar's status: connected / disconected / idle
 * @param {string} lastMessageContent - Define the content text of the last message sent.
 * @param {string|Date} lastMessageDate - Define the date of when the last message was sent.
 * @param {boolean} lastMessageSentByYou - Define if the author of the message is the user connected.
 * @param {boolean} lastMessageUnread - Define if the last message is unread by the user connected.
 * @param {Function} onPress - Define the action of the card when it press.
 * @param {string} status - Define the status of the application of the job seeker.
 *                          Choices: noPlanned / planned / done
 * @param {object} longPressBottomModalProps - Define if long time press display a bottom modal and
 *                                             define also the props of the modal. (Same as Custom Card props)
 *                                             Data structure: {
 *                                              title: "Title of the modal",
 *                                              buttons: [
 *                                                ... // normal custon bottom modal button data
 *                                                onPress: this method get one param: "handleClose" to close the modal
 *                                              ]
 *                                             }
 */
const CVCard = ({
  firstName,
  lastName,
  avatar,
  onPress,
  profession,
  skills,
  status = null,
  longPressBottomModalProps,
}) => {
  const { t } = useTranslation('common');
  const { getFileUrl } = useStrapi();

  const getStatusIcon = status => {
    switch (status) {
      case 'waiting':
        return <Icon name="pending" color={COLORS.ORANGE} />;
      case 'liked':
        return <Icon name="thumb-up" color={COLORS.GREEN} />;
      case 'accepted':
        return <Icon name="thumb-up" color={COLORS.GREEN} />;
      case 'refused':
        return <Icon name="thumb-down" color={COLORS.RED} />;
      case 'pre_interview_viwed':
        return <Icon name="visibility" color={COLORS.BLUE} />;
      default:
        return <Icon name="stop" />;
    }
  };

  return (
    <CustomCard
      t={t}
      onPress={onPress}
      longPressBottomModalProps={longPressBottomModalProps}
    >
      <View style={styles.topLine}>
        <CustomAvatar uri={getFileUrl(avatar, 'avatar')} />
        <View style={styles.details}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'column' }}>
              <Text style={styles.name}>
                {t('fullName', { firstName, lastName })}
              </Text>
              <Text style={styles.prof}>
                {profession}
              </Text>
            </View>
            {status && <Text style={styles.prof}>
              {getStatusIcon(status)}
            </Text>}
          </View>
          <View style={[styles.skills]}>
            {skills.slice(0, 5).map(skill => (
              <SkillCard
                key={skill.id}
                img={getFileUrl(skill.logo, 'skill')}
                size="small"
              />
            ))}
            {skills.length > 5 && (
              <SkillCard
                iconStyle={{ borderColor: 'transparent' }}
                content={`+${jobSeekerConnected.skills.length - 5}`}
                size="small"
              />
            )}
          </View>
        </View>
      </View>
      <View style={styles.bottomLine}>
        <Entypo name="chevron-right" size={18} color={COLORS.DARK_GREY} style={styles.goToIcon} />
      </View>
    </CustomCard>
  );
};

export default CVCard;