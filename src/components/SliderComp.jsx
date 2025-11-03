import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

export default function SliderComp({ limite, setLimite }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Escolha o valor do seu limite:</Text>
      <Slider
        style={styles.slider}
        value={limite}
        step={1000}
        onValueChange={setLimite}
        minimumValue={0}
        maximumValue={10000}
        minimumTrackTintColor="#0a84ff"
        maximumTrackTintColor="#ccc"
        thumbTintColor="#0a84ff"
      />
      <Text style={styles.valor}>
        Valor do limite: <Text style={{ fontWeight: 'bold', color: '#0a84ff' }}>R$ {limite.toFixed(0)},00</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#d9d9d9', borderRadius: 15, padding: 20, alignItems: 'center', width: '100%', marginTop: 20 },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  slider: { width: 500, height: 40 },
  valor: { fontSize: 16, marginTop: 10, color: '#333' },
});

