import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Button, TouchableOpacity } from 'react-native';
import { Camera } from 'expo-camera';
import { Video } from 'expo-av';
import { Icon } from 'react-native-elements';

import GLOBALS from '../../../../constants';

const Record = ({ navigation }) => {
  const [hasAudioPermission, setHasAudioPermission] = useState(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [camera, setCamera] = useState(null);
  const [record, setRecord] = useState(null);
  const type = Camera.Constants.Type.front;
  const video = useRef(null);
  const [recording, setRecording] = useState(false);



  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');

      const audioStatus = await Camera.requestMicrophonePermissionsAsync();
      setHasAudioPermission(audioStatus.status === 'granted');

    })();
  }, []);

  const takeVideo = async () => {
    if(camera){
      setRecording(true);
      const data = await camera.recordAsync();
      setRecord(data.uri);
    }
  };

  const stopVideo = async () => {
    setRecording(false);
    camera.stopRecording();
  };

  if (hasCameraPermission === null || hasAudioPermission === null) {
    return <View />;
  }
  if (hasCameraPermission === false || hasAudioPermission === false) {
    return <Text>No access to camera</Text>;
  }

  if (record !== null) {
    return (
      <View style={{ flex: 1, backgroundColor: GLOBALS.COLOR.PRIMARY_DARK }}>
        <Video
          ref={video}
          style={styles.video}
          source={{
            uri: record,
          }}
          useNativeControls
          resizeMode="contain"
          isLooping
        />
        <Button title="Envoyer la video" onPress={() => navigation.navigate('Home')} />
        <Button title="Reprendre la video" onPress={() => setRecord(null)} />
      </View>
    );
  } else {
    return (
      <Camera
        ref={ref => setCamera(ref)}
        style={styles.fixedRatio}
        type={type}
        ratio={'4:3'}
      >
        <View style={{ flex: 1, alignItems: 'center', marginTop: '180%' }}>
          {recording ? (
            <TouchableOpacity style={styles.stopBtn} onPress={stopVideo}>
              <Icon
                style={styles.icon}
                type="fontisto"
                name="camera"
                color={GLOBALS.DEFAULT_COLOR.WHITE}>
              </Icon>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.recordBtn} onPress={takeVideo}>
              <Icon
                style={styles.icon}
                type="fontisto"
                name="camera"
                color={GLOBALS.DEFAULT_COLOR.WHITE}>
              </Icon>
            </TouchableOpacity>
          )}
        </View>
      </Camera>

    );
  }
};

export default Record;

const styles = StyleSheet.create({
  cameraContainer: {
    flex: 1,
  },
  fixedRatio:{
    flex: 1,
  },
  video: {
    alignSelf: 'center',
    marginTop: 100,
    marginBottom: 20,
    width: 350,
    height: 300,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopBtn: {
    height: 100,
    width: 100,
    borderRadius: 50,
    borderColor: 'transparent',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    backgroundColor: 'red',
  },
  recordBtn: {
    height: 100,
    width: 100,
    borderRadius: 50,
    borderColor: 'transparent',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    backgroundColor: GLOBALS.COLOR.PRIMARY_DARK,
  },
  icon: {
    paddingTop: '35%',
  },
});

