import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useContainerDimensions } from 'hooks/container';

import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';
import CustomButton from 'components/Button/CustomButton';
import TitleText from 'components/Text/TitleText';
import HelperText from 'components/Text/HelperText';
import TextButton from 'components/Button/TextButton';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
  },
  content: {
    marginTop: 40,
    marginBottom: 40,
  },
  skip: {
    marginTop: 20,
    alignSelf: 'center',
  },
});

// TODO: add api for login
const CreateCvChoice = ({ navigation }) => {
  const { t } = useTranslation('createCvChoicePage');
  const container = useContainerDimensions();

  const handleUploadCV = () => {
    //TODO upload
    alert('coming soon');
  };

  return (
    <Layout
      type="tiltedOval"
      hideNavbar
      backButton
    >
      <View style={[styles.container, { height: container.heightWithTopElements }]}>
        <Header subtitle={t('subtitle')} margin />
        <View>
          <View style={styles.content}>
            <TitleText>
              {t('createCvForCandidate')}
            </TitleText>
            <HelperText>
              {t('explanations')}
            </HelperText>
          </View>
          <View>
            <CustomButton onPress={handleUploadCV} style={{ marginBottom: 20 }}>
              <Text>
                {t('uploadCv')}
                <Text style={{ fontSize: 11 }}>
                  {t('pdfMention')}
                </Text>
              </Text>
            </CustomButton>
            <CustomButton
              onPress={() => navigation.navigate('JobSeeker/AccountInformations/CreateCV/MandatoryInfoPage')}
            >
              {t('createCv')}
            </CustomButton>
          </View>
        </View>
        <TextButton onPress={() => navigation.navigate('HomePage')} style={styles.skip}>
          {t('skipStep')}
        </TextButton>
      </View>
    </Layout>
  );
};

export default CreateCvChoice;