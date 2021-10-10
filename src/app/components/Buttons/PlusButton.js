import React from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function PlusButton({ onPress = null }) {
  return (
    <TouchableOpacity style={styles.plusButton} onPress={onPress}>
      <Image source={require('../../assets/usefull-icon/plus.png')} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
   plusButton: {
       marginTop: '7%',
       marginBottom: 20,
   },
});
