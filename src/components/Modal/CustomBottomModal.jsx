import React from 'react';
import { BottomSheet } from 'react-native-elements';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from 'constants/colors';
import CustomButton from '../Button/CustomButton';


const styles = StyleSheet.create({
  button: {
    margin: 10,
  },
  container: {
    paddingHorizontal: 5,
    backgroundColor: COLORS.WHITE,
    paddingTop: 15,
    paddingBottom: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    alignItems: 'center',
  },
});


const CustomBottomModal = ({ title = '', setButtons = [], isVisible = false, onCancelPress = () => null }) => (
  <BottomSheet modalProps={{}} isVisible={isVisible}>

    <View style={styles.container}>
      <Text style={{ marginBottom: 20 }}>{title}</Text>
      {
        setButtons.map((value, index) => {
          return (
            <CustomButton
              key={index}
              invertColor={value.invertColor}
              text={value.text}
              disabled={value.disabled}
              onPress={value.onPress}
              style={[{ marginBottom: 5 }, value.style]}
            />
          );
        })
      }
      <TouchableOpacity onPress={onCancelPress}>
        <Text style={{ fontWeight: 'bold' }}>Annuler</Text>
      </TouchableOpacity>
    </View>
  </BottomSheet>
);

export default CustomBottomModal;