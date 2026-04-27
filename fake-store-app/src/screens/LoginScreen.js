import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import api from "../src/api";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!username || !password) {
      Alert.alert("Erro", "Preencha username e password.");
      return;
    }

    try {
      setLoading(true);

      const usersResponse = await api.get("/users");

      const userExists = usersResponse.data.find(
        (user) => user.username === username && user.password === password
      );

      if (!userExists) {
        Alert.alert("Erro", "Usuário ou senha inválidos.");
        return;
      }

      await api.post("/auth/login", {
        username,
        password,
      });

      navigation.replace("Home");
    } catch (error) {
      Alert.alert("Erro", "Falha ao realizar login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fake Store</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Entrar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    padding: 24
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0D6EFD",
    textAlign: "center",
    marginBottom: 32
  },
  input: {
    borderWidth: 1,
    borderColor: "#0D6EFD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16
  },
  button: {
    backgroundColor: "#0D6EFD",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
});