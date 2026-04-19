import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";

import WelcomeScreen from "./screens/WelcomeScreen";
import CompleteProfileScreen from "./screens/CompleteProfileScreen";
import MainNavigator from "./navigation/MainNavigator";

import { UserProvider, useUser } from "./context/UserContext";
import { ensureDefaultFirebaseApp } from "./firebase/ensureDefaultFirebaseApp";

const Stack = createNativeStackNavigator();

function AppContent() {
  const { userProfile, loading } = useUser();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {userProfile ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainNavigator} />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

export default function App() {
  const [firebaseReady, setFirebaseReady] = useState(false);
  const [firebaseError, setFirebaseError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    ensureDefaultFirebaseApp()
      .then(() => {
        if (!cancelled) setFirebaseReady(true);
      })
      .catch((e) => {
        if (!cancelled) setFirebaseError(e?.message || String(e));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (firebaseError) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 24,
        }}
      >
        <Text style={{ fontWeight: "600", marginBottom: 8 }}>Firebase setup</Text>
        <Text style={{ textAlign: "center", color: "#444" }}>{firebaseError}</Text>
      </View>
    );
  }

  if (!firebaseReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading…</Text>
      </View>
    );
  }

  return (
    <UserProvider>
      <StatusBar style="dark" />
      <AppContent />
    </UserProvider>
  );
}