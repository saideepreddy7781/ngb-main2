import { Stack } from "expo-router";

export default function CommunityLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Community", headerShown: false }}
      />
      <Stack.Screen
        name="[questionId]"
        options={{ title: "Question Detail", headerShown: false }}
      />
      <Stack.Screen
        name="newPost"
        options={{ title: "New Post", headerShown: false }}
      />
      <Stack.Screen
        name={"postDetails"}
        options={{ presentation: "modal", headerShown: false }}
      />
    </Stack>
  );
}
