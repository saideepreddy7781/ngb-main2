import { ResizeMode, Video } from "expo-av";
import { useVideoPlayer, VideoView } from "expo-video";
import React from "react";
import { View, Image, StyleSheet, Dimensions, Text } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import WebView from "react-native-webview";

const { width: screenWidth } = Dimensions.get("window");

type MediaItem = {
  type: "image" | "video";
  uri: string;
};

const data: MediaItem[] = [
  {
    type: "image",
    uri: "https://fastly.picsum.photos/id/407/536/354.jpg?hmac=b6uWN2rWgHlho4a5Q2A6hPMuBOExbOWON7gcF5IWfts",
  },
  {
    type: "image",
    uri: "https://fastly.picsum.photos/id/407/536/354.jpg?hmac=b6uWN2rWgHlho4a5Q2A6hPMuBOExbOWON7gcF5IWfts",
  },
  {
    type: "video",
    uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
  {
    type: "video",
    uri: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  },
];

const ReanimatedCarousel: React.FC = () => {
  const renderItem = ({ item, index }: { item: MediaItem; index: number }) => {
    if (item.type === "image") {
      return (
        <Image
          source={{ uri: item.uri }}
          style={styles.media}
          resizeMode="cover"
        />
      );
    } else if (item.type === "video") {
      const player = useVideoPlayer(item.uri, (player) => {
        player.loop = true;
        player.play();
      });
      return (
        // <Video
        //   source={{ uri: item.uri }}
        //   style={styles.media}
        //                     useNativeControls
        //                     resizeMode={ResizeMode.COVER}
        // />
        // <VideoView
        //   style={styles.media}
        //   player={player}
        //   contentFit={"cover"}
        //   allowsFullscreen
        //   allowsPictureInPicture
        // />
        <WebView
          key={index}
          source={{ uri: item.uri }}
          style={styles.media}
          controls
          resizeMode="cover"
        />
      );
    }
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Unsupported media type</Text>
      </View>
    );
  };

  return (
    <Carousel
      width={screenWidth}
      height={screenWidth * 0.6}
      data={data}
      renderItem={renderItem}
      style={styles.carousel}
      loop
    />
  );
};

const styles = StyleSheet.create({
  media: {
    width: screenWidth-20,
    height: screenWidth * 0.6 - 20,
    margin: 10,
    borderRadius: 10
  },
  carousel: {
    width: screenWidth,
    height: screenWidth * 0.6,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: screenWidth,
    height: screenWidth * 0.6,
    backgroundColor: "#f8d7da",
  },
  errorText: {
    color: "#721c24",
    fontSize: 16,
  },
});

export default ReanimatedCarousel;
