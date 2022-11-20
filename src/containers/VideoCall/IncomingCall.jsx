import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { RTCPeerConnection, RTCView, mediaDevices } from 'react-native-webrtc';
import { useStrapi } from 'hooks/strapi';

import { socket } from 'utils/socket';
import RoundedIconButton from '../../components/Button/RoundedIconButton';
import COLORS from '../../constants/colors';

const { height, width } = Dimensions.get('screen');

const IncomingCall = ({
  navigation,
  route: { params: { offerIceCandidate, offerLocalDescription, receiver, sender, senderName } },
}) => {
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [cachedLocalPC, setCachedLocalPC] = useState(null);
  const [cachedRemotePC] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isFront] = useState(true);
  const [audio] = useState(true);
  const [video] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const { getUser } = useStrapi();
  const currentUser = getUser();

  console.log('receiver: ', receiver);
  useEffect(() => {
    connectionStatus == 'disconnected' && closeStreams();
  }, [connectionStatus]);

  const startCall = async stream => {
    const configuration = {
      iceServers: [
        {
          urls: ['stun:stun.l.google.com:19302'],
        },
      ],
    };
    const localPC = new RTCPeerConnection(configuration);
    localPC.addStream(stream);
    localPC.onaddstream = e => {
      console.log('onaddstream');
      if (e.stream && remoteStream !== e.stream) {
        setRemoteStream(e.stream);
      }
    };
    localPC.onicecandidate = async e => {
      try {
        if (e.candidate != null) {
          const data = {
            sender: sender,
            receiver: receiver,
            senderName: senderName,
            offerIceCandidate: e.candidate,
          };
          socket.emit('sendIceCandiate', data);
        }
      } catch (err) {
        console.error(`Error adding remotePC iceCandidate: ${err}`);
      }
    };
    try {
      await localPC.setRemoteDescription(offerLocalDescription);
      const answer = await localPC.createAnswer();
      await localPC.setLocalDescription(answer);
      const data = {
        sender: sender,
        receiver: receiver,
        senderName: senderName,
        answerLocalDescription: answer,
      };
      socket.emit('sendLocalDescription', data);
    } catch (e) {
      console.log(e);
    }
    offerIceCandidate.forEach(async data => {
      try {
        await localPC.addIceCandidate(data);
      } catch (e) {
        console.log('answer Ice' + e);
      }
    });

    localPC.onconnectionstatechange = e => {
      //console.log('state', e.target);
      setConnectionStatus(e.target.connectionState);
    };

    setCachedLocalPC(localPC);
  };

  const closeStreams = () => {
    if (cachedLocalPC) {
      cachedLocalPC.removeStream(localStream);
      cachedLocalPC.close();
    }
    if (cachedRemotePC) {
      cachedRemotePC.removeStream(remoteStream);
      cachedRemotePC.close();
    }
    navigation.goBack();
  };

  const toggleMute = () => {
    if (!remoteStream) return;
    else {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
        setIsMuted(!isMuted);
      });
    }
  };

  const switchCamera = () => {
    localStream.getVideoTracks().forEach(track => track._switchCamera());
  };

  useEffect(() => {
    startLocalStream();
  }, []);

  const startLocalStream = async () => {
    const devices = await mediaDevices.enumerateDevices();
    const facing = isFront ? 'front' : 'environment';
    const videoSourceId = devices.find(
      device => device.kind === 'videoinput' && device.facing === facing
    );
    const facingMode = isFront ? 'user' : 'environment';
    const constraints = {
      audio: audio,
      video: video
        ? {
          height: height,
          width: width,
          facingMode,
          optional: videoSourceId ? [{ sourceId: videoSourceId }] : [],
        }
        : false,
    };
    const newStream = await mediaDevices.getUserMedia(constraints);
    setLocalStream(newStream);
    startCall(newStream);
  };

  return (
    <View style={styles.container}>
      {connectionStatus !== 'connected' ? (
        <View style={styles.onConnection}>
          <Text style={styles.textCall}>Appel en cours...</Text>
        </View>
      ) : (
        <View style={styles.onCall}>
          <View style={styles.videoContainer}>
            {remoteStream && (
              <RTCView
                style={styles.remoteView}
                streamURL={remoteStream.toURL()}
                objectFit="cover"
                mirror
              />
            )}
          </View>
          <View style={styles.myVideoContainer}>
            {localStream && (
              <RTCView
                style={styles.localView}
                streamURL={localStream.toURL()}
                objectFit="cover"
                mirror
              />
            )}
          </View>
        </View>
      )}
      <View style={styles.buttons}>
        <View style={styles.secondRowButtons}>
          <RoundedIconButton
            name={isMuted ? 'microphone-off' : 'microphone'}
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={toggleMute}
            buttonSize={70}
            iconSize={33}>
          </RoundedIconButton>
          <RoundedIconButton
            name="phone"
            iconColor={COLORS.WHITE}
            backgroundColor={COLORS.RED}
            onPress={closeStreams}
            buttonSize={70}
            iconSize={33}
            style={styles.endCallButton}>
          </RoundedIconButton>
          <RoundedIconButton
            name="atom-variant"
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={switchCamera}
            buttonSize={70}
            iconSize={33}>
          </RoundedIconButton>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  onConnection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onCall: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myVideoContainer: {
    top: height * 0.2,
    right: height * 0.05,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  remoteView: {
    width: width,
    height: '100%',
  },
  localView: {
    height: height * 0.15,
    borderRadius: 5,
    width: width * 0.2,
    position: 'absolute',
    overflow: 'hidden',
  },
  avatar: {
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textCall: {
    fontSize: 18,
    marginBottom: 10,
    color: '#787878',
  },
  secondRowButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  endCallButton: {
    marginHorizontal: 35,
    alignSelf: 'center',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: width,
    backgroundColor: 'transparent',
    position: 'absolute',
    bottom: 0,
    marginBottom: height * 0.1,
  },
  button: {
    width: 75,
    height: 75,
    borderRadius: 50,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#787878',
  },
  text: {
    fontSize: 18,
    color: '#787878',
  },
});

export default IncomingCall;