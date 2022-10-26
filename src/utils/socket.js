import Socket from 'socket.io-client';
import Constants from 'expo-constants';

export const socket = Socket(Constants.manifest.extra.apiUrl);