import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import ScreenWrapper from "@/components/ui/ScreenWrapper";
import Header from "@/components/ui/Header";
import { theme } from "@/constants/Colors";
import { Feather } from '@expo/vector-icons';

export default function GymCourseList({ type = "Video" }) {
  const [courseList, setCourseList] = useState<any>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const gymCourses = [
        {
          id: "gym1",
          title: "Beginner's Strength Training",
          desc: "Learn the basics of weightlifting and strength training",
          image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "Beginner",
          chCount: 12,
          rating: 4.8,
          duration: "4h 30min"
        },
        {
          id: "gym2",
          title: "HIIT Cardio Workout",
          desc: "High-intensity interval training for maximum calorie burn",
          image: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "Intermediate",
          chCount: 8,
          rating: 4.9,
          duration: "3h 15min"
        },
        {
          id: "gym3",
          title: "Yoga for Flexibility",
          desc: "Improve your flexibility and balance with yoga",
          image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8MHx8&auto=format&fit=crop&w=1520&q=80",
          level: "All Levels",
          chCount: 10,
          rating: 4.7,
          duration: "5h 45min"
        },
        {
          id: "gym4",
          title: "Advanced Powerlifting",
          desc: "Take your strength to the next level with advanced powerlifting techniques",
          image: "https://images.unsplash.com/photo-1579758629937-036021eb4203?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "Advanced",
          chCount: 15,
          rating: 4.9,
          duration: "6h 20min"
        },
        {
          id: "gym5",
          title: "Functional Training Basics",
          desc: "Enhance your everyday movement with functional training",
          image: "https://images.unsplash.com/photo-1571019613914-85f342c6a6f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "Beginner",
          chCount: 9,
          rating: 4.6,
          duration: "2h 50min"
        },
        {
          id: "gym6",
          title: "Core Strength Mastery",
          desc: "Build a solid core to improve balance and stability",
          image: "https://images.unsplash.com/photo-1554284126-44f636a72427?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "Intermediate",
          chCount: 7,
          rating: 4.8,
          duration: "3h 10min"
        },
        {
          id: "gym7",
          title: "Meditation and Relaxation",
          desc: "Unwind and refresh with guided meditation sessions",
          image: "https://images.unsplash.com/photo-1523662175815-16a2e22eb0c5?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          level: "All Levels",
          chCount: 5,
          rating: 4.5,
          duration: "2h 30min"
        }
      ];
      setCourseList(gymCourses);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const onPressCourse = (course: any) => {
    router.push("/(tabs)/learn/[courseId]");
  };

  const renderCourseItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} onPress={() => onPressCourse(item)}>
      <Image 
        source={{ uri: item.image }} 
        style={styles.courseImage} 
      />
      <View style={styles.courseDetails}>
        <Text style={styles.courseTitle}>{item.title}</Text>
        <Text style={styles.courseLevel}>
          {item.level} · {item.chCount} lessons
        </Text>
        <View style={styles.courseStats}>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          <Text style={styles.durationText}>{item.duration}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.favoriteButton}>
        <Feather name="heart" size={24} color={theme.colors.gray} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper bg="white">
      <View style={styles.container}>
        <Header title="Search" />
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search now..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Feather name="sliders" size={20} color="white" />
          </TouchableOpacity>
        </View>
        <FlatList
          data={courseList}
          keyExtractor={(item) => item.id}
          renderItem={renderCourseItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    backgroundColor: '#F0F0F0',
    marginRight: 8,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  courseDetails: {
    flex: 1,
    marginLeft: 12,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.dark,
    marginBottom: 4,
  },
  courseLevel: {
    fontSize: 14,
    color: theme.colors.gray,
    marginBottom: 4,
  },
  courseStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: theme.colors.dark,
  },
  durationText: {
    fontSize: 14,
    color: theme.colors.gray,
  },
  favoriteButton: {
    padding: 4,
  },
});
