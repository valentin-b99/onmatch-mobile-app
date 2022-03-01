import React from 'react';
import { View, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { Avatar } from 'react-native-elements';
import { AntDesign , Entypo } from '@expo/vector-icons';

import COLORS from 'constants/colors';

import WaveGradient from './components/WaveGradient';
import TiltedOvalGradient from './components/TiltedOvalGradient';
import CenteredOvalGradient from './components/CenteredOvalGradient';
import Navbar from './components/Navbar';

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: StatusBar.currentHeight + 10,
  },
  topElements: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    marginBottom: 20,
  },
  leftButton: {
    marginRight: 'auto',
  },
  avatar: {
    marginLeft: 'auto',
    backgroundColor: COLORS.WHITE_07,
  },
});

const Layout = ({
  type = 'centeredOval',
  large = false,
  avatar = null,
  onPressAvatar,
  backButton = false,
  closeButton = false,
  hideNavbar = false,
  isRecruiter = false,
  children,
}) => (
  <View>
    {type === 'wave' ? (
      <WaveGradient large={large} />
    ) : type === 'tiltedOval' ? (
      <TiltedOvalGradient large={large} />
    ) : (
      <CenteredOvalGradient large={large} />
    )}
    <View style={styles.container}>
      {(backButton || closeButton || avatar) && (
        <View style={styles.topElements}>
          {(backButton || closeButton) && (
            <TouchableOpacity
              onPress={backButton || closeButton}
              style={styles.leftButton}
              activeOpacity={0.7}
            >
              {backButton && (
                <Entypo name="chevron-thin-left" size={32} color={COLORS.WHITE} />
              )}
              {closeButton && (
                <AntDesign name="close" size={32} color={COLORS.WHITE} />
              )}
            </TouchableOpacity>
          )}
          {avatar && (
            <Avatar
              rounded
              size={50}
              containerStyle={styles.avatar}
              source={{ uri: avatar }}
              onPress={onPressAvatar}
            />
          )}
        </View>
      )}
      {children}
      {!hideNavbar && <Navbar isRecruiter={isRecruiter} />}
    </View>
  </View>
);

export default Layout;
