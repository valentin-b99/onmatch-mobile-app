import React from 'react';
import { Button, Overlay } from 'react-native-elements';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import WINDOW from 'constants/window';
import COLORS from 'constants/colors';
import CustomButton from '../Button/CustomButton';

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
    marginBottom: 15,
    marginTop: 20,
  },
});

const CustomModal = ({ text = '', setButtons = [], isVisible = false, onCancelPress = () => null }) => (
  <View>
    <Button
      title="Open Overlay"
      onPress={isVisible}
      buttonStyle={styles.button}
    />
    <Overlay isVisible={isVisible} onBackdropPress={onCancelPress} overlayStyle={styles.containerOverlay}>
      <Text style={styles.textPrimary}>{text}</Text>
      {
        setButtons.map((value, index) => {
          return (
            <CustomButton
              key={index}
              invertColor={value.invertColor}
              text={value.text}
              disabled={value.disabled}
              onPress={value.onPress}
              style={[styles.button, value.style]}
            />
          );
        })
      }
      <TouchableOpacity onPress={onCancelPress}>
        <Text style={styles.textSecondary}>Annuler</Text>
      </TouchableOpacity>
    </Overlay>
  </View>
);

export default CustomModal;