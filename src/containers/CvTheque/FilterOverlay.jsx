import React, { useState } from 'react';
import { View, StyleSheet, useWindowDimensions, Text } from 'react-native';
import COLORS from 'constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import CustomScrollView from '../../components/ScrollView/CustomScrollView';
import IconButton from '../../components/Button/IconButton';
import CustomTouchableOpacity from '../../components/TouchableOpacity/CustomTouchableOpacity';
import CustomCheckbox from '../../components/Checkbox/CustomCheckbox';
import CustomRoundInput from '../../components/Input/CustomRoundInput';
import CustomPicker from '../../components/Picker/CustomPicker';
import CustomButton from '../../components/Button/CustomButton';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    display: 'flex',
    backgroundColor: COLORS.WHITE,
    zIndex: 1,
    flexDirection: 'column',
    paddingVertical: 50,
  },
  topBar: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    borderBottomWidth: 1,
    paddingVertical: 25,
    borderColor: COLORS.GREY,
    marginHorizontal: 15,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
});

const experiences = [
  'Moins d\'un an',
  '1-2 ans',
  '3-5 ans',
  '6 - 10 ans',
  'Plus de 10 ans',
];

const distance = [
  {
    label: 'À moins de 5km',
    value: '1',
  },
  {
    label: 'À moins de 15km',
    value: '2',
  },
  {
    label: 'À moins de 30km',
    value: '3',
  },
  {
    label: 'À moins de 50km',
    value: '4',
  },
  {
    label: 'À moins de 100km',
    value: '5',
  },
  {
    label: 'Toute la France',
    value: '6',
  }];

// TODO
// eslint-disable-next-line no-unused-vars
const FilterButton = ({ title, options, setOptions }) => {
  const [open, setOpen] = useState(false);

  return (
    <CustomTouchableOpacity onPress={() => setOpen(!open)}>
      <View style={styles.button}>
        <View style={[{ display: 'flex', flexDirection: 'row' }, open && { marginBottom: 15 }]}>
          <MaterialCommunityIcons name="plus" size={20} color="black" />
          <Text>{title}</Text>
        </View>
        {open && (
          <View style={{ display: 'flex', flexDirection: 'column' }}>
            {options?.map(value => (
              <CustomCheckbox
                key={value}
                title={value}
              />
            ))}
          </View>
        )}
      </View>
    </CustomTouchableOpacity>
  );
};

const FilterOverlay = ({ onExit }) => {
  const window = useWindowDimensions();

  return (
    <View style={[styles.container, { height: window.height, width: window.width }]}>
      <View style={styles.topBar}>
        <CustomButton>
          Afficher les résultats
        </CustomButton>
        <IconButton onPress={() => onExit(false)} name="close" size="small" color={COLORS.DARK_GREY} />
      </View>
      <CustomScrollView>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ marginBottom: 15, fontWeight: 'bold' }}>Quoi:</Text>
          <CustomRoundInput placeholder="Commercial, développeur, etc.." />
        </View>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ marginBottom: 15, fontWeight: 'bold' }}>Où:</Text>
          <CustomRoundInput placeholder="Marseille, Montpellier, etc.." />
        </View>
        <View style={{ paddingHorizontal: 15, marginBottom: 15 }}>
          <Text style={{ marginBottom: 15, fontWeight: 'bold' }}>Distance:</Text>
          <CustomPicker placeholder="À moins de 3km" options={distance} />
        </View>
        <FilterButton title="Année d'expérience professionelle" options={experiences} />
      </CustomScrollView>
    </View>
  );
};

export default FilterOverlay;