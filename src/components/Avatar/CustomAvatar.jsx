import React from 'react';
import { StyleSheet } from 'react-native';
import { Avatar, Badge } from 'react-native-elements';

import COLORS from 'constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  connectedBadge: {
    backgroundColor: COLORS.GREEN,
  },
  disconnectedBadge: {
    backgroundColor: COLORS.RED,
  },
  editableBadge: {
    position: 'absolute',
    backgroundColor: COLORS.WHITE,
    borderRadius: 50,
  },
  smallBadge: {
    height: 20,
    width: 20,
    left: 36,
  },
  bigBadge: {
    top: 2,
    height: 24,
    width: 24,
    left: 56,
    justifyContent: 'center',
    alignContent: 'center',
  },
});

const CustomAvatar = ({
  uri,
  isConnected = false,
  showBadge = false,
  small = false,
  xs = false,
  editable = false,
  onPress = null,
}) => {
  let connectionColor;
  let avatarSize;

  if (isConnected) {
    connectionColor = <Avatar.Accessory size={xs ? 12 : 18} style={styles.connectedBadge} name={null}/>;
  } else {
    connectionColor = <Avatar.Accessory size={xs ? 12 : 18} style={styles.disconnectedBadge} name={null}/>;
  }

  if (xs) {
    avatarSize = 34;
  } else if (small) {
    avatarSize = 54;
  } else {
    avatarSize = 74;
  }

  return (
    <>
      <Avatar
        size={avatarSize}
        rounded
        source={{ uri: uri }}
        onPress={onPress}
        title="Bj"
      >
        {showBadge && connectionColor}
        {editable && <Badge
          value={<MaterialCommunityIcons name="pencil" color={COLORS.BLUE} size={xs ? 12 : 18}/>}
          status={null}
          containerStyle={[styles.editableBadge, small ? styles.smallBadge : styles.bigBadge]}
        />}
      </Avatar>
    </>
  );
};

export default CustomAvatar;