import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import COLORS from 'constants/colors';
import Layout from '../../components/Layout/Layout';
import Header from '../../components/Header/Header';
import CustomCheckbox from '../../components/Checkbox/CustomCheckbox';
import CustomButton from '../../components/Button/CustomButton';
import CustomMultiSlider from '../../components/Slider/CustomSlider';


const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    marginBottom: 20,
  },
  title: {
    color: COLORS.DARK_GREY,
    fontWeight: 'bold',
    fontSize: 17,
    marginVertical: 10,
  },
  subtitle: {
    color: COLORS.GREY_08,
    fontSize: 15,
    marginBottom: 5,
  },
});

const MandatoryInfo = ({ navigation }) => {
  const [info, setInfo] = useState({
    tempsPlein: false,
    tempsPartiel: false,
    cdi: false,
    cdd: false,
    interim: false,
    independant: false,
    serviceCivique: false,
    alternance: false,
    stage: false,
    lundiVendredi: false,
    weekend: false,
    weekendOnly: false,
    joursFeries: false,
    heuresSupp: false,
    periodeHuit: false,
    periodeDix: false,
    periodeDouze: false,
    travailJournee: false,
    travailNuit: false,
    amenageable: false,
    salaire: [0, 3000],
  });

  useEffect(() => {
    if (navigation) navigation.setOptions({ tabBarStyle: { display: 'none' } });
  }, []);

  const infoChanger = object => {
    setInfo({
      ...info,
      ...object,
    });
  };

  return (
    <Layout type="wave" scrollable>
      <Header subtitle="Infos nécessaires" helper="Que recherchez vous ?"/>
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Types d&apos;emploi souhaités</Text>
          <CustomCheckbox
            title="Temps plein"
            checked={info.tempsPlein}
            onPress={() => infoChanger({ tempsPlein: !info.tempsPlein })}/>
          <CustomCheckbox
            title="Temps partiel"
            checked={info.tempsPartiel}
            onPress={() => infoChanger({ tempsPartiel: !info.tempsPartiel })}/>
          <CustomCheckbox
            title="CDI"
            checked={info.cdi}
            onPress={() => infoChanger({ cdi: !info.cdi })}/>
          <CustomCheckbox
            title="CDD"
            checked={info.cdd}
            onPress={() => infoChanger({ cdd: !info.cdd })}/>
          <CustomCheckbox
            title="Intérim"
            checked={info.interim}
            onPress={() => infoChanger({ interim: !info.interim })}/>
          <CustomCheckbox
            title="Indépendant / freelance"
            checked={info.independant}
            onPress={() => infoChanger({ independant: !info.independant })}/>
          <CustomCheckbox
            title="Service civique"
            checked={info.serviceCivique}
            onPress={() => infoChanger({ serviceCivique: !info.serviceCivique })}/>
          <CustomCheckbox
            title="Alternance"
            checked={info.alternance}
            onPress={() => infoChanger({ alternance: !info.alternance })}/>
          <CustomCheckbox
            title="Stage"
            checked={info.stage}
            onPress={() => infoChanger({ stage: !info.stage })}/>
        </View>
        <View>
          <Text style={styles.title}>Horaires de travail souhaiteés</Text>
          <Text style={styles.subtitle}>Périodes</Text>
          <CustomCheckbox
            title="Du lundi au vendredi"
            checked={info.lundiVendredi}
            onPress={() => infoChanger({ lundiVendredi: !info.lundiVendredi })}/>
          <CustomCheckbox
            title="Disponible le weekend"
            checked={info.weekend}
            onPress={() => infoChanger({ weekend: !info.weekend })}/>
          <CustomCheckbox
            title="Week-end uniquement"
            checked={info.weekendOnly}
            onPress={() => infoChanger({ weekendOnly: !info.weekendOnly })}/>
          <Text style={styles.subtitle}>Périodes</Text>
          <CustomCheckbox
            title="Travail les jours fériés"
            checked={info.joursFeries}
            onPress={() => infoChanger({ joursFeries: !info.joursFeries })}/>
          <CustomCheckbox
            title="Heures supplémentaires"
            checked={info.heuresSupp}
            onPress={() => infoChanger({ heuresSupp: !info.heuresSupp })}/>
          <Text style={styles.subtitle}>Roulement</Text>
          <CustomCheckbox
            title="Période de travail de 8 heures"
            checked={info.periodeHuit}
            onPress={() => infoChanger({ periodeHuit: !info.periodeHuit })}/>
          <CustomCheckbox
            title="Période de travail de 10 heures"
            checked={info.periodeDix}
            onPress={() => infoChanger({ periodeDix: !info.periodeDix })}/>
          <CustomCheckbox
            title="Période de travail de 12 heures"
            checked={info.periodeDouze}
            onPress={() => infoChanger({ periodeDouze: !info.periodeDouze })}/>
          <CustomCheckbox
            title="Travail en journée"
            checked={info.travailJournee}
            onPress={() => infoChanger({ travailJournee: !info.travailJournee })}/>
          <CustomCheckbox
            title="Travail de nuit"
            checked={info.travailNuit}
            onPress={() => infoChanger({ travailNuit: !info.travailNuit })}/>
          <CustomCheckbox
            title="Horaires aménageables"
            checked={info.amenageable}
            onPress={() => infoChanger({ amenageable: !info.amenageable })}/>
        </View>
        <View>
          <Text style={styles.title}>Salaire souhaités</Text>
          <CustomMultiSlider
            onChange={() => infoChanger({ salaire: [info.salaire[0], info.salaire[1]] })}
            values={info.salaire}
            minValue={0}
            maxValue={10000}
            displayValues/>
        </View>
        <CustomButton text="Continuer" onPress={() => alert(JSON.stringify(info))}/>
      </View>
    </Layout>
  );
};

export default MandatoryInfo;