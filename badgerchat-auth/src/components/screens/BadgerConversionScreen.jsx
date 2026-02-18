import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

function BadgerConversionScreen({ setIsRegistering, setIsGuest }) {
  const handleSignup = () => {
    setIsGuest(false);
    setIsRegistering(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ready to signup?</Text>
      <Text>Join BadgerChat to be able to make posts!</Text>
      <Text />
      <View style={styles.buttonContainer}>
        <Button title="Signup!" color="white" onPress={handleSignup} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginBottom: 14,
    fontSize: 26,
    fontWeight: "500",
  },
  buttonContainer: {
    marginTop: 22,
    backgroundColor: "red",
    borderRadius: 10,
  },
});

export default BadgerConversionScreen;
