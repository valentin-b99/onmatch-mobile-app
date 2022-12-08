import React from 'react';
import { StyleSheet } from 'react-native';
import { Avatar, Badge } from 'react-native-elements';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import COLORS from 'constants/colors';

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: COLORS.WHITE_07,
  },
  connectedBadge: {
    backgroundColor: COLORS.GREEN,
  },
  disconnectedBadge: {
    backgroundColor: COLORS.RED,
  },
  idleBadge: {
    backgroundColor: COLORS.ORANGE,
  },
  editableBadge: {
    position: 'absolute',
    backgroundColor: COLORS.GREY_EXTRA_LIGHT,
    borderColor: COLORS.WHITE,
    borderWidth: 1,
    borderRadius: 50,
    right: -5,
    justifyContent: 'center',
    alignContent: 'center',
  },
  editableNormal: {
    height: 20,
    width: 20,
    top: 5,
  },
  editableSmall: {
    height: 18,
    width: 18,
    top: 2,
  },
  editableLarge: {
    height: 24,
    width: 24,
    top: 5,
  },
  editableExtraLarge: {
    height: 30,
    width: 30,
    top: 5,
  },
});

const SIZE_MAPPING = {
  normal: {
    avatarSize: 54,
    statusSize: 18,
    editSize: 15,
    editStyle: styles.editableNormal,
  },
  small: {
    avatarSize: 34,
    statusSize: 12,
    editSize: 14,
    editStyle: styles.editableSmall,
  },
  large: {
    avatarSize: 74,
    statusSize: 18,
    editSize: 18,
    editStyle: styles.editableLarge,
  },
  extraLarge: {
    avatarSize: 100,
    statusSize: 20,
    editSize: 20,
    editStyle: styles.editableExtraLarge,
  },
};

const STATUS_MAPPING = {
  connected: styles.connectedBadge,
  disconnected: styles.disconnectedBadge,
  idle: styles.idleBadge,
};

/**
 * This is our custom avatar with all style needed. If you want to add an avatar, use this one!
 *
 * @param {string} uri - Define the uri of the avatar image.
 * @param {string} status - Define the status badge of the user.
 *                          Choices: connected / disconnected / idle
 * @param {string} size - Define the size of the avatar.
 *                        Choices: normal (default) / small / large / extraLarge
 * @param {boolean} editable - Define if you want to display the pencil icon.
 * @param {Function} onPress - Define the action when the user click on the avatar.
 * @param {object} style - Define more style on the avatar component if needed.
 */
const CustomAvatar = ({
  uri,
  status,
  size = 'normal',
  editable = false,
  onPress,
  style,
}) => {
  const currentSize = SIZE_MAPPING[size] || SIZE_MAPPING.normal;

  return (
    <Avatar
      size={currentSize.avatarSize}
      rounded
      source={{ uri }}
      onPress={onPress}
      containerStyle={[styles.avatar, style]}
    >
      {status && <Avatar.Accessory size={currentSize.statusSize} style={STATUS_MAPPING[status]} name={null} />}
      {editable && (
        <Badge
          value={<MaterialCommunityIcons name="pencil" color={COLORS.BLUE} size={currentSize.editSize} />}
          status={null}
          containerStyle={[styles.editableBadge, currentSize.editStyle]}
        />
      )}
    </Avatar>
  );
};

export default CustomAvatar;