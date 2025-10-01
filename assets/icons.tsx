import { AntDesign, Ionicons } from "@expo/vector-icons";

export const icons: { [key: string]: any } = {
  index: ({ color }: { color?: string }) => (
    <AntDesign name="home" size={26} color={color} />
  ),
  home: ({ color }: { color?: string }) => (
    <AntDesign name="home" size={26} color={color} />
  ),
  learn: ({ color }: { color?: string }) => (
    <Ionicons name="library-outline" size={26} color={color} />
  ),
  community: ({ color }: { color?: string }) => (
    <Ionicons name="chatbubbles-outline" size={26} color={color} />
  ),
  profile: ({ color }: { color?: string }) => (
    <AntDesign name="user" size={26} color={color} />
  ),
};
