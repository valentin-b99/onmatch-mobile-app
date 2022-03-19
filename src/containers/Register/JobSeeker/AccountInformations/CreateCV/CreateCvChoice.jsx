import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

import COLORS from 'constants/colors';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import CustomTouchableOpacity from 'components/TouchableOpacity/CustomTouchableOpacity';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  content: {
    marginTop: 40,
    marginBottom: 20,
  },
  skip: {
    color: COLORS.BLUE,
    marginTop: 20,
    alignSelf: 'center',
  },
});

// TODO: add api for login
const CreateCvChoice = ({ navigation }) => {
  const container = useContainerDimensions();

  const handleUploadCV = () => {
    // TODO upload

    alert('coming soon');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      navigation={navigation}
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle="Créer un CV" margin />
        <View>
          <View style={styles.content}>
            <TitleText>
              Créer un CV pour postuler
            </TitleText>
            <HelperText>
              Pour postuler aux offres d’emploi que vous propose OnMatch, vous devez d’abord creer un CV.
            </HelperText>
          </View>
          <View>
            <CustomButton
              text={(
                <Text>
                  Téléverser un CV&nbsp;
                  <Text style={{ fontSize: 11 }}>(pdf)</Text>
                </Text>
              )}
              onPress={handleUploadCV}
              style={{ marginBottom: 40 }}
            />
            <CustomButton text="Créer un CV" onPress={() => alert('coming soon')} />
          </View>
        </View>
        <CustomTouchableOpacity onPress={() => alert('coming soon')}>
          <Text style={styles.skip}>
            Passer cette étape
          </Text>
        </CustomTouchableOpacity>
      </View>
    </Layout>
  );
};

export default CreateCvChoice;