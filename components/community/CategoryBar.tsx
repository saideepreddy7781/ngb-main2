import { Category } from "@/lib/types";
import { usePostsStore } from "@/store/postsStore";
import { mockCategories } from "@/db/mock";
import { Entypo, Feather } from "@expo/vector-icons";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("screen");

const data = [...Array(20).keys()].map((value, index) => ({
  name: index,
  job: "Helloworld",
}));

const _colors = {
  active: `#FCD259ff`,
  inactive: `#FFFFF`,
};
const _spacing = 10;

export default function CategoryBar() {
  const flatListRef = useRef<FlatList>(null);
  const [index, setIndex] = useState<number>(0);
  const [viewPosition, setViewPosition] = useState<number>(0.5);
  const {selectedCategory, setSelectedCategory} = usePostsStore();
  const [categoriesData, setCategoriesData] = useState<Category[]>(mockCategories);

  useEffect(() => {
    flatListRef.current?.scrollToIndex({
      index,
      animated: true,
      viewOffset: viewPosition === 0.5 || viewPosition === 1 ? 0 : _spacing,
      viewPosition,
    });
  }, [index, viewPosition]);

  useEffect(() => {
    // Categories are local; nothing to fetch
    setCategoriesData(mockCategories);
  }, []);

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
      <FlatList
        ref={flatListRef}
        initialScrollIndex={index}
        style={{ flexGrow: 0, paddingBottom: 5 }}
        data={categoriesData}
        keyExtractor={(item) => item.categoryId}
        contentContainerStyle={{ paddingLeft: _spacing }}
        horizontal
        renderItem={({ item, index: fIndex }) => {
          return (
            <TouchableOpacity
              onPress={() => {
                setIndex(fIndex);
                console.log(item.categoryId);
                setSelectedCategory(item);
              }}
            >
              <Animated.View
                style={{
                  marginRight: _spacing,
                  padding: _spacing,
                  borderWidth: 2,
                  borderColor: _colors.inactive,
                  borderRadius: 12,
                  backgroundColor:
                    fIndex === index ? _colors.active : _colors.inactive,
                  opacity: fIndex === index ? 1 : 0.6,
                }}
              >
                <Text style={{ color: "#36303F", fontWeight: "700" }}>
                  {item.name}
                </Text>
              </Animated.View>
            </TouchableOpacity>
          );
        }}
      />
      {/* <View
        style={{
          alignItems: "center",
          flexDirection: "row",
          marginTop: _spacing * 10,
        }}
      >
        <View style={{ alignItems: "center" }}>
          <Text
            style={{
              color: "#36303F",
              fontWeight: "700",
              marginBottom: _spacing,
            }}
          >
            Scroll position
          </Text>
          <View
            style={{
              flexDirection: "row",
              width: width / 2,
              justifyContent: "center",
            }}
          >
            <TouchableOpacity onPress={() => {
              setViewPosition(0);
            }}>
              <View
                style={{
                  padding: _spacing,
                  backgroundColor: "#FCD259",
                  borderRadius: _spacing,
                  marginRight: _spacing,
                }}
              >
                <Entypo name="align-left" size={24} color="#36303F" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
                            setViewPosition(0.5);

            }}>
              <View
                style={{
                  padding: _spacing,
                  backgroundColor: "#FCD259",
                  borderRadius: _spacing,
                  marginRight: _spacing,
                }}
              >
                <Entypo
                  name="align-horizontal-middle"
                  size={24}
                  color="#36303F"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
                            setViewPosition(1);

            }}>
              <View
                style={{
                  padding: _spacing,
                  backgroundColor: "#FCD259",
                  borderRadius: _spacing,
                }}
              >
                <Entypo name="align-right" size={24} color="#36303F" />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ alignItems: "center" }}>
          <Text
            style={{ color: "#36303F", fontWeight: "700", marginBottom: 10 }}
          >
            Navigation
          </Text>
          <View
            style={{
              flexDirection: "row",
              width: width / 2,
              justifyContent: "center",
            }}
          >
            <TouchableOpacity onPress={() => {
                            setIndex(index-1);
            }}>
              <View
                style={{
                  padding: _spacing,
                  backgroundColor: "#FCD259",
                  borderRadius: _spacing,
                  marginRight: _spacing,
                }}
              >
                <Feather name="arrow-left" size={24} color="#36303F" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              setIndex(index+1);
            }}>
              <View
                style={{
                  padding: _spacing,
                  backgroundColor: "#FCD259",
                  borderRadius: _spacing,
                }}
              >
                <Feather name="arrow-right" size={24} color="#36303F" />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View> */}
    </View>
  );
}
