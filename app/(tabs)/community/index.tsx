import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
  TextInput,
  SafeAreaView,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Post } from "@/lib/types";
import { PostCard } from "@/components/community/PostCard";
import Avatar from "@/components/ui/Avatar";
import { theme } from "@/constants/Colors";
import { NewPostModal } from "@/components/community/NewPostModal";
import { useNewPostModalStore } from "@/store/newPostModalStore";
import { usePostsStore } from "@/store/postsStore";
import CategoryBar from "@/components/community/CategoryBar";
import { mockPosts } from "@/db/mock";

export default function CommunityPage() {
  const { isPostModalOpen, setIsPostModalOpen } = useNewPostModalStore();
  const { posts, setPosts, selectedCategory } = usePostsStore();
  const [file, setFile] = useState<any>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    fetchPostsData();
  }, []);

  useEffect(() => {
    onRefresh();
  }, [selectedCategory])

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchPostsData();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setRefreshing(false);
    }
  }, [selectedCategory]);

  async function fetchPostsData() {
    try {
      const source = posts && posts.length ? posts : mockPosts;
      const filtered = source.filter((p) =>
        selectedCategory.categoryId === "0" || !selectedCategory.categoryId
          ? true
          : p.categoryId === selectedCategory.categoryId
      );
      setPosts(filtered);
    } catch (error) {
      console.error("Error preparing data:", error);
    } finally {
    }
  }

  const renderItem = ({ item }: { item: Post }) => <PostCard post={item} />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Community</Text>
          <TouchableOpacity
            style={styles.newPostButton}
            onPress={() => setIsPostModalOpen(true)}
          >
            <Ionicons name="add" size={24} color="white" />
            <Text style={styles.newPostButtonText}>New Post</Text>
          </TouchableOpacity>
        </View>
        <CategoryBar />
      </View>

      <FlatList
        data={posts}
        renderItem={renderItem}
        keyExtractor={(item) => item.postId}
        contentContainerStyle={styles.postList}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />

      <NewPostModal onAdd={onRefresh} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  headerContainer: {
    flexDirection: "column",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingBottom: 0,
    backgroundColor: "white",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  newPostButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111827",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  newPostButtonText: {
    color: "white",
    marginLeft: 4,
    fontWeight: "600",
  },
  postList: {
    padding: 16,
    paddingBottom: 60,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e5e7eb",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4b5563",
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  userHandle: {
    fontSize: 14,
    color: "#6b7280",
  },
  cardContent: {
    padding: 16,
    paddingTop: 0,
  },
  postText: {
    fontSize: 16,
    color: "#1f2937",
    lineHeight: 24,
  },
  postImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginTop: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  cardEngagementView: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
  },
  cardEngagementCount: {
    width: 100,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    marginLeft: 4,
    color: "#6b7280",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    width: "90%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#111827",
  },
  mediaUpload: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  mediaUploadText: {
    marginLeft: 8,
    color: "#6b7280",
  },
  postInput: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 12,
    height: 120,
    textAlignVertical: "top",
    marginBottom: 16,
  },
  postButton: {
    backgroundColor: "#111827",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  postButtonText: {
    color: "white",
    fontWeight: "600",
  },
});
