import React, { useState, useEffect } from "react";
import { Text, View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const checkLoginStatus = async () => {
      // Replace this with actual login status check (e.g., SecureStore or Auth API)
      const loggedIn = false; // or true based on login state
      setIsLoggedIn(loggedIn);
      if (isLoggedIn === null) return; // If still loading, don't navigate yet
      // Redirect based on login status
      if (isLoggedIn) {
        router.replace("/(tabs)/home"); // Go to home if logged in
      } else {
        router.replace("/(onboarding)/home"); // Go to onboarding if not logged in
      }
    };

    checkLoginStatus();
  }, [isLoggedIn]);

  // Show a loading indicator while determining login status
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {isLoggedIn === null ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Text>Loading...</Text>
      )}
    </View>
  );
}
