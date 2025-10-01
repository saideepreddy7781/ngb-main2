import { hp, wp } from "@/lib/commonHelper";
import { Category, Post } from "@/lib/types";
import { useCurrentUserStore } from "@/store/currUserStore";
import { useNewPostModalStore } from "@/store/newPostModalStore";
import { usePostsStore } from "@/store/postsStore";
import { mockCategories } from "@/db/mock";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Text,
  Modal,
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import DropdownComponent from "../ui/DropDown";

export const NewPostModal = ({ onAdd }: { onAdd: () => Promise<void> }) => {
  const { isPostModalOpen, setIsPostModalOpen, category } =
    useNewPostModalStore();
  const [newPostText, setNewPostText] = useState("");
  const { currUserId, currUserName, currUserImage } = useCurrentUserStore();
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const { addPost } = usePostsStore();

  const basePost: Post = {
    postId: "",
    categoryId: "1",
    userId: currUserId.toString(),
    userName: currUserName,
    content: "",
    createdAt: "",
    updatedAt: "",
    likesCount: 0,
    commentsCount: 0,
    url: currUserImage,
    userImage: currUserImage,
    image: currUserImage,
    isLiked: false,
    comments: [],
  };

  const addNewPostHandler = async () => {
    const post: Post = {
      ...basePost,
      postId: Date.now().toString(),
      categoryId: category || basePost.categoryId,
      content: newPostText.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (!post.content) {
      Alert.alert("Post", "Please enter some content");
      return;
    }
    addPost(post);
    await onAdd();
  };

  useEffect(() => {
    // categories are local
    const categoriesData = mockCategories.map((item: Category) => ({
      label: item.name,
      value: item.categoryId,
    }));
    setCategories(categoriesData);
  }, []);
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isPostModalOpen}
      onRequestClose={() => setIsPostModalOpen(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Create Post</Text>
            <TouchableOpacity onPress={() => setIsPostModalOpen(false)}>
              <Ionicons name="close" size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.mediaUpload}>
            <Ionicons name="image" size={24} color="#6b7280" />
            <Text style={styles.mediaUploadText}>Upload image or video</Text>
          </TouchableOpacity>
          <DropdownComponent data={categories} />
          <TextInput
            style={styles.postInput}
            multiline
            placeholder="Share your fitness journey..."
            value={newPostText}
            onChangeText={setNewPostText}
          />
          <TouchableOpacity
            style={styles.postButton}
            onPress={() => {
              console.log("hello");
              addNewPostHandler();
              setIsPostModalOpen(false);
              setNewPostText("");
            }}
          >
            <Text style={styles.postButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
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
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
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
