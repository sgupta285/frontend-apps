import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import * as SecureStore from "expo-secure-store";


function BadgerRegisterScreen({ setIsLoggedIn, setIsRegistering }) {
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const attemptingRegister = async () => {
    // Input Validation
    if (!username || !pin || !confirmPin) {
      Alert.alert("Invalid Input", "All fields are required.");
      return;
    }
    if (pin.length !== 7) {
      Alert.alert("Invalid PIN", "PIN must be exactly 7 digits.");
      return;
    }
    if (pin !== confirmPin) {
      Alert.alert("PIN Mismatch", "The entered PINs do not match.");
      return;
    }

    // Registration API Call
    try {
      const response = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8",
        },
        body: JSON.stringify({ username, pin }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and navigate to app
        await SecureStore.setItemAsync("userToken", data.token);
        await SecureStore.setItemAsync("username", username);
        setIsRegistering(false);
        setIsLoggedIn(true);
      } else if (response.status === 409) {
        Alert.alert("Registration Failed", "Username already exists. Please try another.");
      } else {
        Alert.alert("Registration Failed", data.message || "An unexpected error occurred.");
      }
    } catch (error) {
      Alert.alert("Error", "An unexpected error occurred. Please try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join BadgerChat!</Text>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter username here"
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

      <Text style={styles.label}>Confirm PIN</Text>
      <TextInput
        style={styles.input}
        placeholder="Re-enter PIN"
        value={confirmPin}
        onChangeText={setConfirmPin}
        secureTextEntry
        keyboardType="numeric"
        maxLength={7}
      />

      <Button color="crimson" title="Sign Up" onPress={attemptingRegister} />
      <Button color="grey" title="Nevermind!" onPress={() => setIsRegistering(false)} />
    </View>
  );
}

// Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 38,
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    marginTop: 10,
  },
  input: {
    width: "70%",
    borderColor: "black",
    borderWidth: 3,
    marginVertical: 12,
    padding: 15,
  },
});

export default BadgerRegisterScreen;
