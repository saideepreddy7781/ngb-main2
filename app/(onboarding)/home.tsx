import { StatusBar } from "expo-status-bar";
import { Redirect, router, useNavigation, useRouter } from "expo-router";
import {
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "@/constants/Colors";
import Onboarding from "react-native-onboarding-swiper";
import LottieView from "lottie-react-native";
import { useFonts } from "expo-font";
// import { useGlobalContext } from "../context/GlobalProvider";
// import myImage from '../../assets/images/onboarding/1.lottie';

const { width, height } = Dimensions.get("window");

const Welcome = () => {
  //const { loading, isLogged } = useGlobalContext();

  // if (!loading && isLogged) return <Redirect href="/home" />;
  const [fontsLoaded] = useFonts({
    Montserrat: require("@/assets/fonts/Montserrat-Regular.ttf"),
    MontserratBold: require("@/assets/fonts/Montserrat-Bold.ttf"),
    Poppins: require("@/assets/fonts/Poppins-Regular.ttf"),
    PoppinsItalic: require("@/assets/fonts/Poppins-Italic.ttf"),
  });

  const router = useRouter();
  const handleDone = () => {
    router.push("/(auth)/login");
  };

  const doneButton = ({ ...props }) => {
    return (
      <TouchableOpacity style={styles.doneButton} {...props}>
        <Text>Done</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.safeViewContainer}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        bottomBarHighlight={false}
        DoneButtonComponent={doneButton}
        containerStyles={{ paddingHorizontal: 15 }}
        pages={[
          {
            title: (
              <Text style={styles.title}>
                Welcome to Your Personal Training
              </Text>
            ),
            subtitle: (
              <Text style={styles.subtitle}>
                Straight from Nawin Golden Boy
              </Text>
            ),
            backgroundColor: "#a7f3d0",
            image: (
              <Image
                style={styles.lottie}
                source={require("@/assets/images/onboarding/1.png")}
              />
            ),
          },
          {
            title: (
              <Text style={styles.title}>Elevate your Fitness Journey</Text>
            ),
            subtitle: (
              <Text style={styles.subtitle}>
                Discover expert-led courses tailored to your goals
              </Text>
            ),
            backgroundColor: "#fef3c7",
            image: (
              <Image
                style={styles.lottie}
                source={require("@/assets/images/onboarding/2.png")}
              />
            ),
          },
          {
            title: <Text style={styles.title}>Your Journey, Your Pace</Text>,
            subtitle: (
              <Text style={styles.subtitle}>
                Learn at your own pace with flexible course formats
              </Text>
            ),
            backgroundColor: "#fab1a0",
            image: (
              <Image
                style={styles.lottie}
                source={require("@/assets/images/onboarding/4.png")}
              />
            ),
          },
          {
            title: (
              <Text style={styles.title}>
                Start Your Fitness Adventure Today
              </Text>
            ),
            subtitle: (
              <Text style={styles.subtitle}>
                Explore our courses and embark on your fitness journey
              </Text>
            ),
            backgroundColor: "#74b9ff",
            image: (
              <Image
                style={styles.lottie}
                source={require("@/assets/images/onboarding/3.png")}
              />
            ),
          },
        ]}
      />
    </View>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  safeViewContainer: {
    // backgroundColor: theme.light.background, // Assuming you have a defined primary color
    flex: 1,
  },
  lottie: {
    width: "100%",
    height: 300,
  },
  doneButton: {
    padding: 20,
    backgroundColor: theme.light.background,
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    // borderRadius: 30
  },
  title: {
    fontFamily: "Montserrat-Bold",
    fontSize: 24,
    textAlign: "center",
    color: "#333",
    marginTop: 0,
  },
  subtitle: {
    fontFamily: "Poppins-Italic",
    fontSize: 17,
    textAlign: "center",
    color: "#333",
    marginTop: 5,
    padding: 20,
  },
});
