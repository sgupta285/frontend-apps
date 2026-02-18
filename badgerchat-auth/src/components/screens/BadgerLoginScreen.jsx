import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import * as SecureStore from "expo-secure-store";

function BadgerLoginScreen({ setIsLoggedIn, setIsRegistering, setIsGuest }) {
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");

  const attemptingLogin = async () => {
    // Input Validation
    if (!username || !pin) {
      Alert.alert("Invalid Input", "Username and PIN are required.");
      return;
    }
    if (pin.length !== 7) {
      Alert.alert("Invalid PIN", "PIN must be 7 digits long.");
      return;
    }

    // Login API Call
    try {
      const response = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8",
        },
        body: JSON.stringify({ username, pin }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert("Login Failed", data.message || "Incorrect login, please try again.");
        return;
      }

      // Store token and proceed
      await SecureStore.setItemAsync("userToken", data.token);
      await SecureStore.setItemAsync("username", username);
      setIsLoggedIn(true);
    } catch (error) {
      Alert.alert("Error", "An error occurred. Please try again.");
    }
  };

  const continueAsGuest = () => {
    setIsGuest(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BadgerChat Login</Text>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <Text style={styles.label}>PIN</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter 7-digit PIN"
        value={pin}
        onChangeText={setPin}
        secureTextEntry
        keyboardType="numeric"
        maxLength={7}
      />

      <Button title="Login" color="red" onPress={attemptingLogin} />
      <Button title="Sign Up" color="black" onPress={() => setIsRegistering(true)} />
      <Button title="Continue as Guest" color="red" onPress={continueAsGuest} />
    </View>
  );
}

// Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    color: "black",
    marginTop: 10,
  },
  input: {
    width: 200,
    padding: 12,
    borderColor: "black",
    borderWidth: 2,
    marginVertical: 12,
  },
});

export default BadgerLoginScreen;
