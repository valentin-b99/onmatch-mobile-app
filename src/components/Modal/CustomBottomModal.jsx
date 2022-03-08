import React, { useState } from 'react';
import { BottomSheet } from 'react-native-elements';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import COLORS from 'constants/colors';
import CustomButton from '../Buttons/CustomButton';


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


const CustomBottomModal = ({ title = '', setButtons = [] }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <>

      <TouchableOpacity onPress={() => setIsVisible(true)}>
        <Button
          title="Open Bottom Sheet"
          onPress={() => setIsVisible(true)}
          buttonStyle={styles.button}
        />
      </TouchableOpacity>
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
          <TouchableOpacity onPress={() => setIsVisible(false)}>
            <Text style={{ fontWeight: 'bold' }}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>
    </>
  );
};

export default CustomBottomModal;