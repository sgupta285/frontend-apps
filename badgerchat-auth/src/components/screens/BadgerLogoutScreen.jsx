import React from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import * as SecureStore from "expo-secure-store";

function BadgerLogoutScreen({ navigation, setIsLoggedIn, setIsGuest, setIsRegistering }) {
  const handleLogout = async () => {
    try {
      await SecureStore.deleteItemAsync("userToken");
      await SecureStore.deleteItemAsync("username");
      setIsLoggedIn(false);
      setIsGuest(false);
      setIsRegistering(false);
      navigation.navigate("Landing");
    } catch (error) {
      Alert.alert("Error", "There was an error logging out. Please try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Are you sure you're done?</Text>
      <Text style={styles.subtitle}>We hope to see you again soon!</Text>
      <Button title="Logout" color="red" onPress={handleLogout} />
    </View>
  );
}

export default BadgerLogoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    marginBottom: 14,
    fontSize: 20,
    fontWeight: "500"
  },
  subtitle: {
    color: "black",
    fontSize: 18,
    marginBottom: 12
  }
});

/*
Sources:
- Expo SecureStore: https://docs.expo.dev/versions/latest/sdk/securestore/
- React Navigation navigation.navigate: https://reactnavigation.org/docs/navigation-prop/
*/
