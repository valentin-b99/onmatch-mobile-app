import React from 'react';
import { useNavigation } from '@react-navigation/native';

import COLORS from 'constants/colors';

import IconButton from 'components/Button/IconButton';


const ProfileIconButton = ({ Library, icon, label, navigateTo }) => {
  const navigation = useNavigation();

  const handleNavigate = () => {
    navigation.navigate(navigateTo);
  };

  return (
    <IconButton
      name={icon}
      Library={Library}
      color={COLORS.WHITE}
      size="normal"
      label={label}
      onPress={handleNavigate}
    />
  );
};

export default ProfileIconButton;
