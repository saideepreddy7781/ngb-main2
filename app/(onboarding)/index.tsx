import React from "react";
import { View, Text, ScrollView, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Onboarding() {
  const router = useRouter();
  return (
    <View>
      <ScrollView horizontal pagingEnabled>
        {[1, 2, 3].map((item) => (
          <View key={item} style={{ width: 300, padding: 20 }}>
            <Text>Onboarding Screen {item}</Text>
          </View>
        ))}
      </ScrollView>
      <Button
        title="Get Started"
        onPress={() => router.push("/(auth)/login")}
      />
    </View>
  );
}
