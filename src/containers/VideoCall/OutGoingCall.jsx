import React, { useEffect, useState } from 'react';
import {
  View,
  Dimensions,
  Text,
  StyleSheet,
} from 'react-native';
import { RTCPeerConnection, mediaDevices, RTCView } from 'react-native-webrtc';

import { socket } from 'utils/socket';
import CustomAvatar from 'components/Avatar/CustomAvatar';
import COLORS from 'constants/colors';
import { useStrapi } from '../../hooks/strapi';
import RoundedIconButton from '../../components/Button/RoundedIconButton';

const { height, width } = Dimensions.get('screen');

const OutGoingCall = ({ navigation, route: { params: { messageRoomId, recipient } } }) => {
  const { getUser, getFileUrl } = useStrapi();
  const currentUser = getUser();

  const [audio] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [cachedLocalPC, setCachedLocalPC] = useState(null);
  const [cachedRemotePC, setCachedRemotePC] = useState(null);
  const [localStream, setLocalStream] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isFront] = useState(true);
  const [offerDescription, setofferDescription] = useState(null);
  const [offerIceCandidate, setOfferIceCandidate] = useState([]);
  const [receiver] = useState(receiver);
  const [remoteStream, setRemoteStream] = useState(null);
  const [video] = useState(true);

  useEffect(() => {
    startLocalStream();
    socket.on('endCall', () => {
      closeStreams();
    });
  }, []);

  useEffect(() => {
    connectionStatus == 'disconnected' && closeStreams();
  }, [connectionStatus]);

  useEffect(() => {
    const data = {
      sender: currentUser.id,
      receiver: messageRoomId,
      senderName: currentUser.userInformation.firstName + ' ' + currentUser.userInformation.lastName,
      offerIceCandidate: offerIceCandidate,
      offerLocalDescription: offerDescription,
    };
    offerIceCandidate.length > 0
    && offerDescription
    && socket.emit('offer', data);
  }, [offerIceCandidate, offerDescription]);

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

  const startCall = async stream => {
    let newOfferIceCandidate = [];
    let newOfferLocalDescription = null;
    const configuration = {
      iceServers: [
        {
          urls: ['stun:stun.1.google.com:19302'],
        },
      ],
    };
    const localPC = new RTCPeerConnection(configuration);
    localPC.addStream(stream);
    localPC.onaddstream = e => {
      if (e.stream && remoteStream !== e.stream) {
        setRemoteStream(e.stream);
      }
    };
    localPC.onicecandidate = async e => {
      try {
        if (e.candidate) {
          newOfferIceCandidate.push(e.candidate);
          await setOfferIceCandidate(newOfferIceCandidate);
        }
      } catch (err) {
        console.error(`Error adding remotePC iceCandidate: ${err}`);
      }
    };

    try{
      newOfferLocalDescription = await localPC.createOffer();
      await localPC.setLocalDescription(newOfferLocalDescription);
      setofferDescription(newOfferLocalDescription);
      socket.on('answerLocalDescription', async data => {
        console.log('answerLocalDescription', data.data.answerLocalDescription);
        localPC.setRemoteDescription(data.data.answerLocalDescription);
      });
      socket.on('answerIceCandiate', async data => {
        console.log('answerIceCandiate', data.data.offerIceCandidate);
        localPC.addIceCandidate(data.data.offerIceCandidate);
      });
    }catch(err){
      console.log(err);
    }
    localPC.onconnectionstatechange = e => {
      //console.log('state', e.target);
      console.log('connectionStatus', connectionStatus);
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

  return (
    <View style={styles.container}>
      {connectionStatus !== 'connected' ? (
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
      )}
      <View style={[styles.buttons, connectionStatus === 'connected' && { position: 'absolute' }]}>
        {connectionStatus !== 'connected' && <View style={styles.firstRowButtons}>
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
          {connectionStatus === 'connected' && <RoundedIconButton
            name={isMuted ? 'microphone-off' : 'microphone'}
            iconColor={COLORS.DARK_GREY}
            backgroundColor={COLORS.WHITE}
            onPress={toggleMute}
            buttonSize={70}
            iconSize={33}>
          </RoundedIconButton>}
          <RoundedIconButton
            name="phone"
            iconColor={COLORS.WHITE}
            backgroundColor={COLORS.RED}
            onPress={closeStreams}
            buttonSize={70}
            iconSize={33}
            style={styles.endCallButton}>
          </RoundedIconButton>
          {connectionStatus === 'connected' && <RoundedIconButton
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
});

export default OutGoingCall;