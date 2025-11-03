import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import TextIn from './src/components/TextIn';
import PickerComp from './src/components/PickerComp';
import SliderComp from './src/components/SliderComp';
import SwitchComp from './src/components/SwitchComp';
import ButtonComp from './src/components/ButtonComp';

export default function App() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');
  const [limite, setLimite] = useState(0);
  const [estudante, setEstudante] = useState(false);

  return (
    <View style={styles.main}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Cadastro de Cliente 🏦</Text>

          <TextIn nome={nome} setNome={setNome} idade={idade} setIdade={setIdade} />
          <PickerComp sexo={sexo} setSexo={setSexo} />
          <SliderComp limite={limite} setLimite={setLimite} />
          <SwitchComp estudante={estudante} setEstudante={setEstudante} />

          <ButtonComp
            nome={nome}
            idade={idade}
            sexo={sexo}
            limite={limite}
            estudante={estudante}
          />
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: '#f2f2f2' },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 20,
    textAlign: 'center',
  },
});
