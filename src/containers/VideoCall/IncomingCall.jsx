import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import {
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
  RTCView,
  MediaStream,
  MediaStreamTrack,
  mediaDevices,
  registerGlobals,
} from 'react-native-webrtc';
import InCallManager from 'react-native-incall-manager';

import { useStrapi } from 'hooks/strapi';

import { socket } from 'utils/socket';
import RoundedIconButton from '../../components/Button/RoundedIconButton';
import COLORS from '../../constants/colors';
import CustomAvatar from '../../components/Avatar/CustomAvatar';
import { useTranslation } from 'react-i18next';

const { height, width } = Dimensions.get('screen');

const IncomingCall = ({
  navigation,
  route: { params: { offer, receiver, sender, messageRoomId } },
}) => {
  const { t } = useTranslation('incomingCallPage');
  const [isMuted, setIsMuted] = useState(false);
  const [isFront] = useState(true);

  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const { getUser, getFileUrl } = useStrapi();
  const currentUser = getUser();

  const [startCall, setStartCall] = useState(false);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [peerConnection, setPeerConnection] = useState(
    new RTCPeerConnection({
      iceServers: [
        {
          urls: 'stun:stun.l.google.com:19302',
        }, {
          urls: 'stun:stun1.l.google.com:19302',
        }, {
          urls: 'stun:stun2.l.google.com:19302',
        },
      ],
      iceCandidatePoolSize: 10,
    })
  );

  const [iceCandidates, setIceCandidates] = useState([]);

  useEffect(() => {
    console.log('IncomingCall');
    try {
      InCallManager.start({ media: 'audio' });
      InCallManager.setForceSpeakerphoneOn(true);
      InCallManager.setSpeakerphoneOn(true);
    } catch (err) {
      console.log('err: ', err);
    }

    return () => {
      InCallManager.stop();
    };
  }, [currentUser]);


  useEffect(() => {
    socket.on('answerIceCandidate', data => {
      data.data.candidate.forEach(candidate => {
        peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
      });
    });

    socket.on('endCallReceiver', data => {
      console.log('endCallIN');
      peerConnection.close();
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
      if (remoteStream) {
        remoteStream.getTracks().forEach(track => track.stop());
      }
      navigation.goBack();
    });

    mediaDevices.enumerateDevices().then(sourceInfos => {
      let videoSourceId;
      for (let i = 0; i < sourceInfos.length; i++) {
        const sourceInfo = sourceInfos[i];
        if (
          sourceInfo.kind == 'videoinput'
          && sourceInfo.facing == (isFront ? 'front' : 'environment')
        ) {
          videoSourceId = sourceInfo.deviceId;
        }
      }
      mediaDevices
        .getUserMedia({
          audio: true,
          video: {
            mandatory: {
              minWidth: 500,
              minHeight: 300,
              minFrameRate: 30,
            },
            facingMode: isFront ? 'user' : 'environment',
            optional: videoSourceId ? [{ sourceId: videoSourceId }] : [],
          },
        })
        .then(stream => {
          setLocalStream(stream);
          peerConnection.addStream(stream);
        })
        .catch(error => {
          console.log('error: ', error);
        });
    });

    peerConnection.onaddstream = event => {
      console.log('On Add Stream IN', event);
      setRemoteStream(event.stream);
    };

    peerConnection.onicecandidate = event => {
      if (event.candidate) {
        let newIceCandidates = iceCandidates;
        newIceCandidates.push(event.candidate);
        setIceCandidates(newIceCandidates);
      } else {
        console.log('Sent All Ice');
        console.log('iceCandidates: ', iceCandidates);
        socket.emit('sendOfferIceCandidate', {
          candidate: iceCandidates,
          messageRoomId,
        });
      }
    };

    peerConnection.onconnectionstatechange = event => {
      console.log('On Connection State Change IN', event);
      setConnectionStatus(event.target.connectionState);
    };

    return () => {
      socket.off('answerIceCandidate');
      socket.off('endCallReceiver');
    };
  }, []);

  const handleStartCall = () => {
    setStartCall(true);
    peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
    peerConnection.createAnswer().then(sessionDescription => {
      peerConnection.setLocalDescription(sessionDescription);
      socket.emit('answer', {
        answer: sessionDescription,
        messageRoomId,
      });
    });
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

  const closeStreams = () => {
    peerConnection.close();
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }
    if (remoteStream) {
      remoteStream.getTracks().forEach(track => track.stop());
    }
    socket.emit('sendEndCallHost', {
      messageRoomId,
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {!startCall ? (
        <View style={styles.callContainer}>
          <View style={styles.callAvatar}>
            <CustomAvatar
              style={styles.avatar}
              size="large"
              uri={getFileUrl(sender?.userInformation?.avatar, 'avatar')}
            />
            <Text style={styles.name}>{sender?.userInformation?.firstName + ' ' + sender?.userInformation?.lastName}</Text>
            <Text style={styles.textCall}>{t('incomingCallMessage', { firstName: sender?.userInformation?.firstName})}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <RoundedIconButton
              name="phone"
              iconColor={COLORS.WHITE}
              backgroundColor={COLORS.GREEN}
              onPress={handleStartCall}
              buttonSize={70}
              iconSize={33}
              style={styles.endCallButton}>
            </RoundedIconButton>
            <RoundedIconButton
              name="phone-off"
              iconColor={COLORS.WHITE}
              backgroundColor={COLORS.RED}
              onPress={closeStreams}
              buttonSize={70}
              iconSize={33}
              style={styles.endCallButton}>
            </RoundedIconButton>
          </View>
        </View>
      )
        : (connectionStatus !== 'connected' ? (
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
        ))}
      <View style={styles.buttons}>
        {startCall && <View style={styles.secondRowButtons}>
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
        </View>}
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
  callContainer: {
    display: 'flex',
    height: '100%',
    alignItems: 'center',
    paddingVertical: 150,
    justifyContent: 'space-between',
  },
  callAvatar: {
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});

export default IncomingCall;