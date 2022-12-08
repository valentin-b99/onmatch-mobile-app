import 'dotenv/config';
import COLORS from './src/constants/colors';

module.exports = {
  name: 'OnMatch',
  slug: 'onmatch',
  owner: 'valentin.b.onmatch.fr',
  version: 'beta-1.0.0',
  orientation: 'portrait',
  icon: './src/assets/icon.png',
  primaryColor: COLORS.BLUE,
  splash: {
    image: './src/assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: COLORS.WHITE,
  },
  updates: {
    fallbackToCacheTimeout: 0,
  },
  assetBundlePatterns: [
    '**/*',
  ],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'fr.onmatch',
    buildNumber: '1.0.0',
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './src/assets/adaptive-icon.png',
      backgroundColor: COLORS.WHITE,
    },
    package: 'fr.onmatch',
    versionCode: 1,
  },
  web: {
    favicon: './src/assets/favicon.png',
  },
  extra: {
    eas: {
      projectId: 'c0a2f167-ce29-4455-9ce2-98a35c6ab8bb',
    },
    i18nDebug: process.env.I18N_DEBUG,
    apiUrl: process.env.API_URL,
    expoNotificationPushUrl: process.env.EXPO_NOTIFICATION_PUSH_URL,
    iceServers: process.env.ICE_SERVERS,
  },
};