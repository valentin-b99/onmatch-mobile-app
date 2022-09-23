import React from 'react';
import CustomModal from './CustomModal';
import { Overlay } from 'react-native-elements';
import { Image, StyleSheet, Text } from 'react-native';
import CustomTouchableOpacity from '../TouchableOpacity/CustomTouchableOpacity';
import WINDOW from '../../constants/window';
import COLORS from '../../constants/colors';

const styles = StyleSheet.create({
  button: {
    height: WINDOW.height * 0.05,
    width: WINDOW.width * 0.5,
  },
  containerOverlay: {
    borderRadius: 15,
    padding: 25,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: WINDOW.width * 0.8,
    minWidth: WINDOW.width * 0.8,
    backgroundColor: COLORS.WHITE,
  },
  textPrimary: {
    marginBottom: 20,
    textAlign: 'center',
    color: COLORS.DARK_GREY,
    fontSize: 15,
  },
  textSecondary: {
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 20,
  },
});

const ErrorModal = ({ t, error, isVisible, onCancelPress }) => (
  <Overlay isVisible={isVisible} onBackdropPress={onCancelPress} overlayStyle={styles.containerOverlay}>
    <Image source={require('assets/icon.png')} style={{ height: 50, width: 50 }} />
    <Text style={styles.textSecondary}>
      {`${t('common:error.error')} ${error.error?.status} - ${t('common:error.wentWrong')}.`}
    </Text>
    <Text style={styles.textPrimary}>{`${error.error?.message} - ${error.error?.name}`}</Text>
    <Text style={styles.textPrimary}>{t('common:error.messageDetails')}</Text>
    {onCancelPress && (
      <CustomTouchableOpacity onPress={onCancelPress}>
        <Text style={styles.textSecondary}>
          {t('common:cancel')}
        </Text>
      </CustomTouchableOpacity>
    )}
  </Overlay>
);

export default ErrorModal;