import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function TextIn({ nome, setNome, idade, setIdade }) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={styles.label}>Nome:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Idade:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 16,
     fontWeight: 'bold',
      marginTop: 10 },
  input: { borderWidth: 1,
     borderColor: '#999',
      borderRadius: 8,
       padding: 8,
        marginTop: 5, 
        width: 500, 
        backgroundColor: 'beige' },
});
