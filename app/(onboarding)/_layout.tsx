import { Stack } from "expo-router";

export default function OnBoardingLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="home"
        options={{
          title: "Home Screen",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
