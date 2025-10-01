// import React from "react";
// import { View, Button, Text } from "react-native";
// import { useRouter } from "expo-router";

// export default function Login() {
//   const router = useRouter();
//   return (
//     <View>
//       <Text>Login</Text>
//       <Button
//         title="Sign in with Google"
//         onPress={() => router.push("/(tabs)/home")}
//       />
//     </View>
//   );
// }

import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@/components/ui/ScreenWrapper";
import { StatusBar } from "expo-status-bar";
import { hp, wp } from "@/lib/commonHelper";
import { theme } from "@/constants/Colors";
import Button from "@/components/ui/Button";
import { useRouter } from "expo-router";
import { useFonts } from "expo-font";

// GoogleSignin.configure({
//   webClientId: web,
//   scopes: ["https://www.googleapis.com/auth/drive.readonly"], // what API you want to access on behalf of the user, default is email and profile
//   offlineAccess: true,
//   forceCodeForRefreshToken: true,
//   iosClientId: ios,
// });

const Login = () => {
  const [fontsLoaded] = useFonts({
    Montserrat: require("@/assets/fonts/Montserrat-Regular.ttf"),
    MontserratBold: require("@/assets/fonts/Montserrat-Bold.ttf"),
    Poppins: require("@/assets/fonts/Poppins-Regular.ttf"),
    PoppinsItalic: require("@/assets/fonts/Poppins-Italic.ttf"),
  });
  const router = useRouter();

  


  return (
    <ScreenWrapper bg="white">
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Image
          style={styles.welcomeImage}
          resizeMode="contain"
          source={require("@/assets/images//onboarding/1.png")}
        />

        <View style={{ gap: 20 }}>
          <Text style={styles.title}>Get Started!</Text>
          <Text style={styles.punchline}>
            Find the perfect blend of online and personalized training.
          </Text>
        </View>
        <View style={styles.footer}>
          <Button
            title="Continue"
            buttonStyle={{
              marginHorizontal: wp(3),
              textAlign: "center",
              fontFamily: "Montserrat-Regular",
              color: theme.colors.text,
              fontSize: hp(1.6),
            }}
            onPress={() => {
              router.push("/(tabs)/home");
            }}
          />

          {/* <View style={styles.bottomTextContainer}>
                    <Text style={styles.loginText}>
                           Already have an account!                   
                    </Text>
                    <Pressable onPress={()=> router.push('/(auth)/login')}>
                        <Text style={[styles.loginText, {color: theme.colors.primaryDark, fontWeight: "600"}]}>
                            Login
                        </Text>
                    </Pressable>          
                </View> */}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "white",
    paddingHorizontal: wp(5),
  },
  welcomeImage: {
    height: hp(40),
    width: wp(150),
    alignSelf: "center",
  },
  title: {
    color: theme.colors.text,
    fontSize: hp(4),
    textAlign: "center",
    fontFamily: "Montserrat-Bold",
  },
  punchline: {
    textAlign: "center",
    paddingHorizontal: wp(10),
    fontSize: hp(1.7),
    fontFamily: "Poppins-Italic",
    color: theme.colors.text,
  },
  footer: {
    gap: 30,
    width: "100%",
  },
  bottomTextContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  loginText: {
    textAlign: "center",
    fontFamily: "Montserrat-Regular",
    color: theme.colors.text,
    fontSize: hp(1.6),
  },
});
