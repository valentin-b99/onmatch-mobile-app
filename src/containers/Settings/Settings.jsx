import React from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';

import COLORS from 'constants/colors';

import { useStrapi } from 'hooks/strapi';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  options: {
    marginBottom: 50,
  },
  title: {
    marginLeft: 10,
    marginBottom: 5,
    color: COLORS.DARK_GREY,
  },
  btnOptions: {
    height: 50,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  textOptions: {
    marginLeft: 10,
  },
  btnLogout: {
    height: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const Settings = () => {
  const { logout } = useStrapi();

  const handleLogout = async () => {
    try {
      await logout();
    } catch(e) {
      console.error(e); // TODO sentry
      alert('An error occured!'); // TODO translate
    }
  };

  //@todo translate all messages
  return (
    <View style={styles.container} >

      <View style={styles.options}>
        <Text style={styles.title}>
          Nous contacter
        </Text>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            Numéro de téléphone
          </Text>
        </View>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            Compte connectés
          </Text>
        </View>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            Email
          </Text>
        </View>
      </View>

      <View style={styles.options}>
        <Text style={styles.title}>
          Nous contacter
        </Text>
        <View style={styles.btnOptions}>
          <Text style={styles.textOptions}>
            Aide et support
          </Text>
        </View>
      </View>

      <TouchableOpacity onPress={handleLogout} style={styles.btnLogout}>
        <Text>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Settings;