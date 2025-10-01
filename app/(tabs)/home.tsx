import React, { useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import CarouselComponent from "../../components/carousel";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.welcomeText}> Goood Morning Fellowssss💪</Text>
          <Text style={styles.subtitle}>Let's crush today's workout!</Text>
        </View>
        <View style={styles.carouselContainer}>
          <CarouselComponent/>
        </View>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statValue}>2,345</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>⏱️</Text>
            <Text style={styles.statValue}>45</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🎯</Text>
            <Text style={styles.statValue}>80%</Text>
            <Text style={styles.statLabel}>Goal</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Today's Workouts 🏋️‍♂️</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.workoutContainer}
        >
          <TouchableOpacity style={styles.workoutCard}>
            <Text style={styles.workoutEmoji}>💪</Text>
            <Text style={styles.workoutTitle}>Upper Body</Text>
            <Text style={styles.workoutInfo}>45 min • Intermediate</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.workoutCard}>
            <Text style={styles.workoutEmoji}>🦵</Text>
            <Text style={styles.workoutTitle}>Leg Day</Text>
            <Text style={styles.workoutInfo}>50 min • Advanced</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.workoutCard}>
            <Text style={styles.workoutEmoji}>🧘‍♂️</Text>
            <Text style={styles.workoutTitle}>Core & Stretch</Text>
            <Text style={styles.workoutInfo}>30 min • Beginner</Text>
          </TouchableOpacity>
        </ScrollView>

        <Text style={styles.sectionTitle}>Progress Tracking 📈</Text>
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Weekly Goal Progress</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "80%" }]} />
          </View>
          <Text style={styles.progressText}>4 of 5 workouts completed</Text>
        </View>

        <Text style={styles.sectionTitle}>Upcoming Classes 📅</Text>
        <View style={styles.classesContainer}>
          <TouchableOpacity style={styles.classCard}>
            <Text style={styles.classEmoji}>🏃‍♂️</Text>
            <View style={styles.classInfo}>
              <Text style={styles.classTitle}>HIIT Cardio</Text>
              <Text style={styles.classTime}>Today, 6:00 PM</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.classCard}>
            <Text style={styles.classEmoji}>🧘‍♀️</Text>
            <View style={styles.classInfo}>
              <Text style={styles.classTitle}>Yoga Flow</Text>
              <Text style={styles.classTime}>Tomorrow, 7:30 AM</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Gym Highlights 📸</Text>
        
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 20,
    backgroundColor: "#fff",
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
    marginLeft: 6,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  statCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    width: "30%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    padding: 20,
    paddingBottom: 10,
  },
  workoutContainer: {
    paddingLeft: 20,
  },
  workoutCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginRight: 15,
    width: 160,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  workoutEmoji: {
    fontSize: 32,
    marginBottom: 10,
  },
  workoutTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  workoutInfo: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  progressCard: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: "#666",
  },
  classesContainer: {
    padding: 20,
  },
  classCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  classEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  classInfo: {
    flex: 1,
  },
  classTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  classTime: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  carouselContainer: {
    marginVertical: 20,
  },
});
