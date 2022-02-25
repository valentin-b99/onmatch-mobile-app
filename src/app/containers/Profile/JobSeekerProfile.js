import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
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
            <MaterialCommunityIcons name="cog" color={'#ffffff'} size={75} />
            <Text style={{ color: 'white' }}>Paramètres</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={noop}>
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              marginHorizontal: windowWidth * 0.14,
            }}>
            <MaterialCommunityIcons name="eye" color={'#ffffff'} size={75} />
            <Text style={{ color: 'white' }}>CV</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={noop}>
          <View style={styles.buttonBarIconContainer}>
            <MaterialCommunityIcons name="shield" color={'#ffffff'} size={75} />
            <Text style={{ color: 'white' }}>Abonnements</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: windowHeight * 0.08 }}>
        <Text style={{ color: 'black', fontSize: 18 }}>
          Dernieres candidatures
        </Text>
        <Text style={{ color: 'black', fontSize: 18 }}>Derniers messages</Text>
      </View>
    </ProfileLayout>
  );
};

export default JobSeekerProfile;
