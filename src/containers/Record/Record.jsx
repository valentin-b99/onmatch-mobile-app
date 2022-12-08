import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import { Video } from 'expo-av';
import { Icon } from 'react-native-elements';
import { Entypo } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

import COLORS from 'constants/colors';
import { useStrapi } from 'hooks/strapi';

import QuestionCardPreInterview from 'components/Card/QuestionCard/QuestionCardPreInterview';
import CustomButton from 'components/Button/CustomButton';
import TextButton from 'components/Button/TextButton';
import Layout from 'components/Layout/Layout';
import Header from 'components/Header/Header';

const styles = StyleSheet.create({
  fixedRatio: {
    flex: 1,
  },
  video: {
    alignSelf: 'center',
    marginTop: 50,
    marginBottom: 20,
    width: '100%',
    height: '75%',
  },
  backPosition: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  back: {
    marginTop: '15%',
    margin: '3%',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messagePosition: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  message: {
    marginTop: '5%',
    justifyContent: 'center',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icons: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    margin: 50,
  },
  iconBtn: {
    height: 100,
    width: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveIcon: {
    height: 80,
    width: 80,
    borderRadius: 50,
    backgroundColor: COLORS.RED,
  },
  upload: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    backgroundColor: COLORS.BLACK_08,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textUpload: {
    fontSize: 25,
    color: COLORS.WHITE,
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    height: '95%',
  },
  textBox: {
    display: 'flex',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  body: {
    marginBottom: 10,
  },
});

const Record = ({ route: { params: { step, question, jobSeekerApplicationId } }, navigation }) => {
  const { t } = useTranslation('recordPage');
  const { findOne, create, delete: del, uploadMedia, getUser } = useStrapi();

  const [hasAudioPermission, setHasAudioPermission] = useState(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [camera, setCamera] = useState(null);
  const [record, setRecord] = useState(null);
  const [mediaId, setMediaId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [recruiterVideo, setRecruiterVideo] = useState(null);
  const type = Camera.Constants.Type.front;
  const video = useRef(null);
  const [recording, setRecording] = useState(false);
  const [asRecorded, setAsRecorded] = useState(false);
  const currentUser = getUser();

  useEffect(async () => {
    const questionAnswers = await findOne(
      `/job-seekers/applications/${jobSeekerApplicationId}/questions/${question?.id}/answers`
    );

    if (currentUser?.type === 'recruiter' && recruiterVideo === null) {
      setUploading(true);

      if (questionAnswers.length) {
        setRecruiterVideo(questionAnswers[questionAnswers.length - 1].video.url);
      }
      setUploading(false);
    } else {
      setMediaId(questionAnswers[questionAnswers.length - 1].video.id);
      setRecord(questionAnswers[questionAnswers.length - 1].video.url);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');

      const audioStatus = await Camera.requestMicrophonePermissionsAsync();
      setHasAudioPermission(audioStatus.status === 'granted');

    })();
  }, []);

  const takeVideo = async () => {
    if (camera) {
      setAsRecorded(true);
      setRecording(true);
      const data = await camera.recordAsync();
      setRecord(data.uri);
    }
  };

  const stopVideo = async () => {
    setRecording(false);
    camera.stopRecording();
  };

  const deleteVideo = async () => {
    await del('/upload/files', mediaId);
  };

  const sendVideo = async () => {
    try {
      if (record) {
        mediaId && await deleteVideo();
        setUploading(true);
        const fileNameSlit = record.split('/');
        const mediaUploaded = await uploadMedia(record, 'video/mp4', fileNameSlit[fileNameSlit.length - 1]);
        setMediaId(mediaUploaded?.[0]?.id);
        await create(`/job-seekers/job-offers/questions/${question.id}/answers`, {
          jobSeekerApplication: jobSeekerApplicationId,
          video: mediaUploaded?.[0]?.id,
        });
        setUploading(false);
        navigation.navigate('ContactTakePage');
      }
    } catch (e) {
      console.error(e);
      Alert.alert(t('error.send.title'), t('error.send.message'));
    }
  };

  const backPressed = () => {
    navigation.goBack();
  };

  if (hasCameraPermission === null || hasAudioPermission === null) {
    return <View />;
  }
  if (hasCameraPermission === false || hasAudioPermission === false) {
    return <Text>{t.noCameraAccess}</Text>;
  }


  if ((record && currentUser?.type === 'job_seeker') || currentUser?.type === 'recruiter') {
    return (
      recruiterVideo || (video && currentUser?.type === 'job_seeker') ? (
        <View style={{ flex: 1 }}>
          {uploading && (
            <View style={styles.upload}>
              <Text style={styles.textUpload}>
                {currentUser.type === 'job_seeker' ? t('uploading') : t('downloading')}
              </Text>
            </View>
          )}
          <Video
            ref={video}
            style={styles.video}
            source={{
              uri: currentUser.type === 'job_seeker' ? record : recruiterVideo,
            }}
            useNativeControls
            resizeMode="contain"
            isLooping={currentUser?.type === 'job_seeker'}
          />
          {(currentUser?.type === 'job_seeker') && (
            <View style={{ alignItems: 'center' }}>
              {asRecorded && <CustomButton onPress={() => sendVideo()}>
                {t('sendVideo')}
              </CustomButton>}
              <CustomButton
                style={{ alignSelf: 'center', marginTop: 15, marginBottom: 15 }}
                onPress={async () => {
                  setAsRecorded(false);
                  setRecord(null);
                  if (!asRecorded && !mediaId) {
                    await deleteVideo();
                  }
                }}
              >
                {t('retakeVideo')}
              </CustomButton>
            </View>
          )}
          <View style={{ alignItems: 'center' }}>
            <TextButton onPress={backPressed}>
              {t('goBack')}
            </TextButton>
          </View>
        </View>
      ) : (
        <Layout hideNavbar containerStyle={styles.container} small>
          <Header
            subtitle={t('subtitle')}
          />
          <View style={styles.textBox}>
            <Text style={styles.title}>
              {t('titleNoAnswer', {
                question: question.text,
              })}
            </Text>
            <Text style={styles.body}>{t('textNoAnswer')}</Text>
            <Text>{t('goCheck')}</Text>
          </View>
          <CustomButton onPress={() => navigation.navigate('ApplicationListPage')}>
            {t('goBack')}
          </CustomButton>
        </Layout>
      )
    );
  } else {
    return (
      <Camera
        ref={ref => setCamera(ref)}
        style={styles.fixedRatio}
        type={type}
        ratio="16:9"
      >
        <View style={styles.backPosition}>
          <TouchableOpacity style={styles.back} onPress={() => backPressed()}>
            <Entypo name="chevron-thin-left" size={32} color={COLORS.WHITE} />
          </TouchableOpacity>
        </View>
        <View style={styles.messagePosition}>
          <View style={styles.message}>
            <QuestionCardPreInterview t={t} number={step} question={question.text} />
          </View>
        </View>
        <View style={styles.icons}>
          {recording ? (
            <TouchableOpacity disabled={uploading} style={styles.iconBtn} onPress={() => stopVideo()}>
              <View style={styles.liveIcon} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity disabled={uploading} style={styles.iconBtn} onPress={() => takeVideo()}>
              <Icon
                type="feather"
                name="video"
                size={35}
                color={COLORS.WHITE}>
              </Icon>
            </TouchableOpacity>
          )}
        </View>
      </Camera>
    );
  }
};

export default Record;