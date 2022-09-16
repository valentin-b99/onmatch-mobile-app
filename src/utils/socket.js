import Socket from 'socket.io-client';
import Config from '../../config';

export const socket = Socket(Config.api.url);
