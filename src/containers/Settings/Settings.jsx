import React from 'react';
import { View } from 'react-native';
import Layout from '../../components/Layout/Layout';
import CustomButton from '../../components/Button/CustomButton';
import { useStrapi } from '../../hooks/strapi';

const Settings = () => {
  const { logout } = useStrapi();

  const handleDisconnection = async () => {
    try {
       await logout();
    } catch (e) {
      console.error(e);
      alert('An error occured');
    }
  };

  return (
    <Layout>
      <View>
        <CustomButton invertColor onPress={handleDisconnection}>
          Se déconnecter
        </CustomButton>
      </View>
    </Layout>
  );
};

export default Settings;