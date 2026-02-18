import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BadgerNewsScreen from '../screens/BadgerNewsScreen';
import BadgerPreferencesScreen from '../screens/BadgerPreferencesScreen';

// Setup bottom tabs https://reactnavigation.org/docs/bottom-tab-navigator/
const Tab = createBottomTabNavigator();

export default function BadgerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Define tab icons https://www.geeksforgeeks.org/react-native-vector-icons/
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            News: focused ? 'newspaper' : 'newspaper-outline',
            Preferences: focused ? 'settings' : 'settings-outline'
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        // Set tab colors  
        tabBarActiveTintColor: 'red',
        tabBarInactiveTintColor: 'gray'
      })}
    >
      <Tab.Screen name="News" component={BadgerNewsScreen} />
      <Tab.Screen name="Preferences" component={BadgerPreferencesScreen} />
    </Tab.Navigator>
  );
}