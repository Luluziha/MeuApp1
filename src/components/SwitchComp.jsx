import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';

export default function SwitchComp({ estudante, setEstudante }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Você é estudante?</Text>
      <Switch value={estudante} onValueChange={setEstudante} thumbColor="blue" trackColor={{ false: "#767577", true: "#81b0ff" }} />
      <Text style={styles.status}>{estudante ? "Sim" : "Não"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 },
  label: { fontSize: 16 },
  status: { fontSize: 16, marginLeft: 10 },
});
