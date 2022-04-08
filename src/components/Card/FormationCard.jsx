import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import COLORS from 'constants/colors';

import CustomAvatar from 'components/Avatar/CustomAvatar';
import CustomCard from './CustomCard';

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
  message: {
    fontSize: 12,
    color: COLORS.BLACK,
  },
});

/**
 * This is the card of message used in the messages list for job seeker & recruiter
 *
 * @param {string} enterprise - Define if the name of the contact.
 * @param {string} avatar - Define the avatar's uri of the contact.
 * @param {string} poste - Define the content text of the last message sent.
 * @param {string} city - Define the date of when the last message was sent.
 * @param {Function} onPress - Define the action of the card when it press.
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
const FormationCard = ({
  enterprise,
  avatar,
  poste,
  city,
  onPress,
  longPressBottomModalProps,
}) => (
  <CustomCard onPress={onPress} longPressBottomModalProps={longPressBottomModalProps}>
    <View style={styles.topLine}>
      <CustomAvatar uri={avatar} />
      <View style={styles.details}>
        <Text style={styles.name}>
          {enterprise}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.message}>
          {poste}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.message}>
          {city}
        </Text>
      </View>
    </View>
  </CustomCard>
);

export default FormationCard;
