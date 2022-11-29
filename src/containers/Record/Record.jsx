import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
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
  const currentUser = getUser();

  useEffect(async () => {
    if (currentUser?.type === 'recruiter' && recruiterVideo === null) {
      setUploading(true);
      const questionAnswers = await findOne(`/recruiters/job-offers/questions/${question?.id}/answers`);

      setRecruiterVideo(questionAnswers[questionAnswers.length - 1].video.url);
      setUploading(false);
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
      setRecording(true);
      const data = await camera.recordAsync();
      setRecord(data.uri);
    }
  };

  const stopVideo = async () => {
    setRecording(false);
    camera.stopRecording();
  };

  const sendVideo = async () => {
    try {
      if (record) {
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
      alert('An error occured');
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


  if (record !== null || currentUser?.type === 'recruiter') {
    return (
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
        {(currentUser?.type === 'job_seeker') ? (
          <View style={{ alignItems: 'center' }}>
            <CustomButton onPress={() => sendVideo()}>
              {t('sendVideo')}
            </CustomButton>
            <TextButton
              style={{ alignSelf: 'center', marginTop: 15 }}
              onPress={async () => {
                setRecord(null);
                try {
                  await del('/upload/files', mediaId);
                } catch (e) {
                  console.error(e);
                }
              }}
            >
              {t('retakeVideo')}
            </TextButton>
          </View>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <CustomButton onPress={() => navigation.goBack()}>
              {t('goBack')}
            </CustomButton>
          </View>
        )}
      </View>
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
