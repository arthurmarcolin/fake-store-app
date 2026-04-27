import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function GroupInfoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informações do Grupo</Text>

      <Text style={styles.description}>
        Este aplicativo foi desenvolvido como trabalho acadêmico utilizando
        React Native com Expo, consumindo dados da Fake Store API.
      </Text>

      <View style={styles.memberCard}>
        <Text style={styles.memberName}>Nome: Arthur Marcolin</Text>
        <Text style={styles.ra}>RA: 1137711</Text>
      </View>

      <View style={styles.memberCard}>
        <Text style={styles.memberName}>Nome: Léo Felipe Zoldan</Text>
        <Text style={styles.ra}>RA: 1138725</Text>
      </View>

      <View style={styles.memberCard}>
        <Text style={styles.memberName}>Nome: Naubert Migliavacca</Text>
        <Text style={styles.ra}>RA: 1138130</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0D6EFD",
    marginBottom: 16,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 24,
  },
  memberCard: {
    backgroundColor: "#F4F8FF",
    borderWidth: 1,
    borderColor: "#D6E6FF",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  memberName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D6EFD",
  },
  ra: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
  },
});