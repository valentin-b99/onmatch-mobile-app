import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import Layout from '../../components/Layout/Layout';
import Header from '../../components/Header/Header';
import { useStrapi } from '../../hooks/strapi';
import { useContainerDimensions } from '../../hooks/container';
import CustomInput from '../../components/Input/CustomInput';
import CustomCheckbox from '../../components/Checkbox/CustomCheckbox';
import CustomMultiSlider from '../../components/Slider/CustomSlider';
import CustomButton from '../../components/Button/CustomButton';

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    paddingBottom: 50,
  },
  mandatoryFields: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  title: {
    fontWeight: 'bold',
    marginTop: 25,
  },
});

const NewOffer = ({ navigation }) => {
  const { t } = useTranslation();
  const { getUser, getUrl, request } = useStrapi();
  const [contractsDesired, setContractsDesired] = useState([]);
  const container = useContainerDimensions();
  const height = container.height;
  const currentUser = getUser();

  useEffect(async () => {
    try {
      const res = await request('GET', '/job-contracts');
      setContractsDesired(res);
    } catch (e) {
      console.error(e);
      alert('An error occured.');
    }
  }, []);


  const [info, setInfo] = useState({
    ...contractsDesired?.reduce((acc, k) => ({ ...acc, [k]: false }), {}),
    title: '',
    skills: '',
    description: '',
    questions1: '',
    questions2: '',
    questions3: '',
    salary: [15000, 30000],
  });

  const handleChangeCheckbox = key => () =>
    setInfo({
      ...info,
      [key]: !info[key],
    });


  const handleOnChange = key => e => setInfo({ ...info, [key]: e.nativeEvent.text });

  const handleChangeSlider = key => values =>
    setInfo({
      ...info,
      [key]: values,
    });

  const handleSubmit = async () => {
    // TODO submit
    const req = {
      job_offer: {
        title: info.title,
        description: info.description,
        educations_required: '',
        experiences_required: '',
      },
      job_contracts: [
        {
          job_contract: 1,
        },
      ],
      position_takings: [
        // {
        //   job_position_taking: 1,
        // },
      ],
      job_salaries: [
        // {
        //   job_salary: 1,
        // },
      ],
      skills: [
        // {
        //   skill: 1,
        // },
      ],
    };


    try {
      await request('POST', '/recruiter/job-offers', { data: req });
      navigation.navigate('HomePage');
    } catch (e) {
      console.error(e);
      alert('An error occured.');
    }
  };

  return (
    <Layout type="wave" medium backButton avatar={getUrl(currentUser?.avatar[0].url)} scrollable>
      <Header subtitle="Offre d'emploi" helper="Poster une offre d'emploi"/>
      <View style={[styles.container, { height: height }]} onLayout={container.handleOnLayout}>
        <View style={styles.mandatoryFields}>
          <Text style={{ color: 'red' }}>* </Text>
          <Text>Champs obligatoires</Text>
        </View>
        <CustomInput
          type="text"
          label="Nom de l'annonce"
          placeholder="Nom de l'annonce"
          value={info.title}
          onChange={handleOnChange('title')}
          required
          t={t}
        />
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>Types d'emploi voulu </Text>
          <Text style={{ color: 'red' }}>*</Text>
        </View>
        {contractsDesired?.map(value => (
          <CustomCheckbox
            key={value?.id}
            title={t(`common:contracts.${value?.name}`)}
            checked={info[value?.name]}
            onPress={handleChangeCheckbox(value?.name)}
          />
        ))}
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>Salaire </Text>
          <Text style={{ color: 'red' }}>*</Text>
        </View>
        <CustomMultiSlider values={info.salary} onChange={handleChangeSlider} minValue={15000} maxValue={30000}/>
        <CustomInput
          type="text"
          label="Compétences"
          placeholder="Excel, javascript..."
          required
          t={t}
        />
        <CustomInput
          type="text"
          style={{ marginTop: 25 }}
          label="Description"
          placeholder={t('salaryDesired')}
          t={t}
          value={info.description}
          onChange={handleOnChange('description')}
          required
        />
        <View style={[styles.mandatoryFields, styles.title]}>
          <Text>Pré-entretien </Text>
          <Text style={{ color: 'red' }}>*</Text>
        </View>
        <CustomInput
          type="text"
          label="Question 1"
          placeholder="Présentez-vous."
          value={info.questions1}
          onChange={handleOnChange('questions1')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label="Question 2"
          style={{ marginTop: 25 }}
          placeholder="Présentez-vous."
          value={info.questions2}
          onChange={handleOnChange('questions2')}
          required
          t={t}
        />
        <CustomInput
          type="text"
          label="Question 3"
          placeholder="Présentez-vous."
          style={{ marginTop: 25 }}
          value={info.questions3}
          onChange={handleOnChange('questions3')}
          required
          t={t}
        />
        <CustomButton
          // TODO: ameliorer le margin
          onPress={handleSubmit}>
          Valider
        </CustomButton>
      </View>
    </Layout>
  );
};

export default NewOffer;