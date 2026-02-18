import React, { useState, useEffect } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import * as SecureStore from "expo-secure-store";

import BadgerChatroomScreen from "./screens/BadgerChatroomScreen";
import BadgerRegisterScreen from "./screens/BadgerRegisterScreen";
import BadgerLoginScreen from "./screens/BadgerLoginScreen";
import BadgerLandingScreen from "./screens/BadgerLandingScreen";
import BadgerConversionScreen from "./screens/BadgerConversionScreen";
import BadgerLogoutScreen from "./screens/BadgerLogoutScreen";

const ChatDrawer = createDrawerNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [chatrooms, setChatrooms] = useState([]);

  // Load available chatrooms (if logged in or guest)
  useEffect(() => {
    const loadChatrooms = async () => {
      const headers = {
        "Content-Type": "application/json",
        "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
      };

      const token = await SecureStore.getItemAsync("userToken");
      if (token && !isGuest) headers.Authorization = `Bearer ${token}`;

      try {
        const res = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/chatrooms", {
          method: "GET",
          headers
        });

        if (!res.ok) throw new Error("Failed to fetch chatrooms");
        const data = await res.json();
        setChatrooms(data);
      } catch (err) {
        console.error("Error fetching chatrooms:", err);
        setChatrooms([]);
      }
    };

    if (isLoggedIn || isGuest) loadChatrooms();
  }, [isLoggedIn, isGuest]);

  // Show registration screen if user is signing up
  if (isRegistering) {
    return (
      <BadgerRegisterScreen
        setIsLoggedIn={setIsLoggedIn}
        setIsRegistering={setIsRegistering}
      />
    );
  }

  // Show login screen if neither logged in nor guest
  if (!isLoggedIn && !isGuest) {
    return (
      <BadgerLoginScreen
        setIsLoggedIn={setIsLoggedIn}
        setIsRegistering={setIsRegistering}
        setIsGuest={setIsGuest}
      />
    );
  }

  // Main drawer navigation once user is authenticated or guest
  return (
    <NavigationContainer>
      <ChatDrawer.Navigator>
        <ChatDrawer.Screen
          name="Landing"
          component={(props) => <BadgerLandingScreen {...props} isGuest={isGuest} />}
        />

        {chatrooms.map(chatroom => (
          <ChatDrawer.Screen
            key={chatroom}
            name={chatroom}
            component={BadgerChatroomScreen}
            initialParams={{ chatroom, isGuest }}
          />
        ))}

        {isGuest ? (
          <ChatDrawer.Screen
            name="Signup"
            component={(props) => (
              <BadgerConversionScreen
                {...props}
                setIsRegistering={setIsRegistering}
                setIsGuest={setIsGuest}
              />
            )}
          />
        ) : (
          <ChatDrawer.Screen
            name="Logout"
            component={(props) => (
              <BadgerLogoutScreen
                {...props}
                setIsLoggedIn={setIsLoggedIn}
                setIsGuest={setIsGuest}
                setIsRegistering={setIsRegistering}
              />
            )}
          />
        )}
      </ChatDrawer.Navigator>
    </NavigationContainer>
  );
}

/*
References:
- React Navigation Drawer: https://reactnavigation.org/docs/drawer-based-navigation/
- Expo SecureStore: https://docs.expo.dev/versions/latest/sdk/securestore/
- FlatList docs: https://reactnative.dev/docs/flatlist
*/
