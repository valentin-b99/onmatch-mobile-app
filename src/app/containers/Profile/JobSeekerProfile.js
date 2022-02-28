import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import COLORS from 'constants/colors';
import ProfileLayout from './ProfileLayout';

const JobSeekerProfile = () => {
  const windowHeight = Dimensions.get('window').height;
  const windowWidth = Dimensions.get('window').width;
  const noop = React.useMemo(() => null);

  const styles = StyleSheet.create({
    buttonBarContainer: {
      flexDirection: 'row',
      marginTop: windowHeight * 0.05,
      justifyContent: 'space-between',
    },

    buttonBarIconContainer: { flexDirection: 'column', alignItems: 'center' },
  });

  return (
    <ProfileLayout isRecruiter={false}>
      <View style={styles.buttonBarContainer}>
        <TouchableOpacity onPress={noop}>
          <View style={styles.buttonBarIconContainer}>
            <MaterialCommunityIcons name="cog" color={COLORS.WHITE} size={75} />
            <Text style={{ color: COLORS.WHITE }}>Paramètres</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={noop}>
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              marginHorizontal: windowWidth * 0.14,
            }}>
            <MaterialCommunityIcons name="eye" color={COLORS.WHITE} size={75} />
            <Text style={{ color: COLORS.WHITE }}>CV</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={noop}>
          <View style={styles.buttonBarIconContainer}>
            <MaterialCommunityIcons name="shield" color={COLORS.WHITE} size={75} />
            <Text style={{ color: COLORS.WHITE }}>Abonnements</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: windowHeight * 0.08 }}>
        <Text style={{ color: COLORS.BLACK, fontSize: 18 }}>
          Dernieres candidatures
        </Text>
        <Text style={{ color: COLORS.BLACK, fontSize: 18 }}>Derniers messages</Text>
      </View>
    </ProfileLayout>
  );
};

export default JobSeekerProfile;
