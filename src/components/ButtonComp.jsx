import React from 'react';
import { View, Button, Alert, StyleSheet, Platform } from 'react-native';

export default function ButtonComp({ nome, idade, sexo, limite, estudante }) {
  const handleSubmit = () => {
   
    if (!nome.trim() || !idade.trim() || !sexo) {
      if (Platform.OS === 'web') {
        alert("Erro: Por favor, preencha todos os campos antes de enviar.");
      } else {
        Alert.alert("Erro", "Por favor, preencha todos os campos antes de enviar.");
      }
      return;
    }

    const idadeNum = parseInt(idade);
    if (isNaN(idadeNum) || idadeNum <= 0) {
      if (Platform.OS === 'web') {
        alert("Erro: Idade inválida. Digite um número maior que zero.");
      } else {
        Alert.alert("Erro", "Idade inválida. Digite um número maior que zero.");
      }
      return;
    }

    
    const msg = `Nome: ${nome}\nIdade: ${idadeNum}\nSexo: ${sexo}\nLimite: R$ ${limite.toFixed(2)}\nEstudante: ${estudante ? "Sim" : "Não"}`;

    if (Platform.OS === 'web') {
      alert(msg);
    } else {
      Alert.alert("Cadastro realizado!", msg);
    }
  };

  return (
    <View style={styles.buttonContainer}>
      <Button title="Cadastrar" onPress={handleSubmit} color="#007BFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: { marginTop: 30, width: '100%' },
});
