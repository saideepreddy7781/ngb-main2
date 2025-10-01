import { Stack } from "expo-router";

export default function LearnLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Learn", headerShown: false }}
      />
      <Stack.Screen
        name="[courseId]"
        options={{ title: "Course Detail", headerShown: false }}
      />
      <Stack.Screen
        name="[courseId]/[chapterId]"
        options={{ title: "Chapter Detail", headerShown: false }}
      />
    </Stack>
  );
}
