import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function PickerComp({ sexo, setSexo }) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={styles.label}>Selecione o sexo:</Text>
      <Picker selectedValue={sexo} onValueChange={setSexo} style={styles.picker}>
        <Picker.Item label="Selecione..." value="" />
        <Picker.Item label="Feminino" value="Feminino" />
        <Picker.Item label="Masculino" value="Masculino" />
        <Picker.Item label="Não Binário" value="Não Binário" />
        <Picker.Item label="Prefiro não dizer" value="Prefiro não dizer" />
      </Picker>
      {sexo ? <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Sexo selecionado: {sexo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  picker: { backgroundColor: '#fff', borderRadius: 8 },
});
