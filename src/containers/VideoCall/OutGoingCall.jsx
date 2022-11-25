import React, { useEffect, useState } from 'react';
import {
  View,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';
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

import { socket } from 'utils/socket';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import COLORS from 'constants/colors';
import { useStrapi } from '../../hooks/strapi';
import RoundedIconButton from '../../components/Button/RoundedIconButton';
import { useTranslation } from 'react-i18next';
const { height, width } = Dimensions.get('screen');

const OutGoingCall = ({ navigation, route: { params: { messageRoomId, recipient } } }) => {
  const { getUser, getFileUrl } = useStrapi();
  const { t } = useTranslation('outgoingCallPage');
  const currentUser = getUser();

  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [isFront] = useState(true);

  const [answer, setAnswer] = useState(false);
  const [iceCandidateDone, setIceCandidateDone] = useState(false);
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

  const handleAnswer = answer => {
    peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
    setAnswer(true);
  };

  useEffect(() => {
    if (answer) {
      socket.emit('sendOfferIceCandidate', {
        candidate: iceCandidates,
        messageRoomId,
      });
    }
    return () => {
      socket.off('sendOfferIceCandidate');
    };
  }, [iceCandidateDone, answer]);
  useEffect(() => {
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
    socket.on('answerCall', data => {
      handleAnswer(data.data.answer);
    });
    socket.on('answerIceCandidateInitCall', data => {
      data.data.candidate.map(candidate => {
        peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
      });
    });

    socket.on('endCallHost', data => {
      console.log('endCallOU');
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
      console.log('On Add Stream Out', event);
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
        setIceCandidateDone(true);
      }
    };

    peerConnection.onconnectionstatechange = event => {
      console.log('On Connection State Change OUT', event);
      setConnectionStatus(event.target.connectionState);
    };
    return () => {
      socket.off('answerCall');
      socket.off('answerIceCandidateInitCall');
      socket.off('endCallHost');
    };
  }, []);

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
    socket.emit('sendEndCallReceiver', {
      messageRoomId,
    });
    navigation.goBack();
  };

  const startTheCall = () => {
    setStartCall(true);

    peerConnection.createOffer().then(offer => {
      peerConnection.setLocalDescription(offer).then(() => {
        socket.emit('offer', {
          offer,
          messageRoomId,
          sender: currentUser,
        });
      });
    });
  };

  return (
    <View style={styles.container}>
      {!startCall ? (
        <View style={styles.callContainer}>
          <View style={styles.callAvatar}>
            <CustomAvatar
              style={styles.avatar}
              size="large"
              uri={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
              status={recipient?.userConnectionStatus?.status}
            />
            <Text style={styles.name}>{recipient?.userInformation?.firstName + ' ' + recipient?.userInformation?.lastName}</Text>
            <Text style={styles.textCall}>{t('outgoingCallMessage', { firstName: recipient?.userInformation?.firstName})}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <RoundedIconButton
              name="phone"
              iconColor={COLORS.WHITE}
              backgroundColor={COLORS.GREEN}
              onPress={startTheCall}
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
      ) : (connectionStatus !== 'connected' ? (
        <View style={styles.onConnection}>
          <CustomAvatar
            style={styles.avatar}
            size="large"
            uri={getFileUrl(recipient?.userInformation?.avatar, 'avatar')}
            status="connected"
          />
          <Text style={styles.name}>{recipient?.userInformation?.firstName + ' ' + recipient?.userInformation?.lastName}</Text>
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
      <View style={[styles.buttons, connectionStatus === 'connected' && { position: 'absolute' }]}>
        {(connectionStatus !== 'connected' && startCall) && <View style={styles.firstRowButtons}>
          <RoundedIconButton
            name={isMuted ? 'microphone-off' : 'microphone'}
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={toggleMute}
            buttonSize={70}
            iconSize={33}>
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
        <View style={styles.secondRowButtons}>
          {(connectionStatus === 'connected' && startCall) && <RoundedIconButton
            name={isMuted ? 'microphone-off' : 'microphone'}
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={toggleMute}
            buttonSize={70}
            iconSize={33}>
          </RoundedIconButton>}
          {startCall && <RoundedIconButton
            name="phone"
            iconColor={COLORS.WHITE}
            backgroundColor={COLORS.RED}
            onPress={closeStreams}
            buttonSize={70}
            iconSize={33}
            style={styles.endCallButton}>
          </RoundedIconButton>}
          {(connectionStatus === 'connected' && startCall) && <RoundedIconButton
            name="atom-variant"
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={switchCamera}
            buttonSize={70}
            iconSize={33}>
          </RoundedIconButton>}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE_08,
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
    height: '100%',
    width: width,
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
    color: COLORS.DARK_GREY,
  },
  buttons: {
    bottom: 0,
    flexDirection: 'column',
    marginHorizontal: width * 0.15,
    marginBottom: height * 0.1,
  },
  firstRowButtons: {
    flexDirection: 'row',
    marginBottom: 150,
    justifyContent: 'space-between',
  },
  secondRowButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  endCallButton: {
    marginHorizontal: 35,
    alignSelf: 'center',
  },
  text: {
    fontSize: 18,
    color: COLORS.DARK_GREY,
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

export default OutGoingCall;