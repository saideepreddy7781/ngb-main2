import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
//   import {
//     createComment,
//     fetchPostDetails,
//     removeComment,
//   } from "@/services/postService";
import { hp, wp } from "@/lib/commonHelper";
import { theme } from "@/constants/Colors";
//   import { useAuth } from "@/hooks/useAuth";
import { PostCard } from "@/components/community/PostCard";
import { useEffect, useRef, useState } from "react";
import Loading from "@/components/ui/Loading";
import Input from "@/components/ui/CustomInput";
import CommentItem from "@/components/community/CommentItem";
import Send from "@/assets/icons/Send";
import { usePostsStore } from "@/store/postsStore";
import { useCurrentUserStore } from "@/store/currUserStore";
//   import { supabase } from "@/lib/supabase";
//   import { getUserData } from "@/services/userService";

const PostDetails = () => {
  const { postId } = useLocalSearchParams();
  let user = {
    id: "nihar",
    name: "Nihar",
    address: "Some address",
    email: "some@mail.com",
    phoneNumber: "9938487382",
    bio: "Some cool bio",
    image: "",
  };

  const router = useRouter();
  const inputRef = useRef(null);
  const commentRef = useRef("");
  const [loading, setLoading] = useState(false);
  const [post, setPost] = useState<any>({ comments: [] });
  const [startLoading, setStartLoading] = useState(true);
  const { getPostByPostId, addComment } = usePostsStore();
  const { currUserId, currUserImage, currUserName } = useCurrentUserStore();

  const onNewComment = async () => {
    if (!commentRef.current) return null;

    const data = {
      userId: currUserId,
      userName: currUserName,
      userImage: currUserImage,
      postId: postId,
      content: commentRef?.current,
      commentId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as any;

    setLoading(true);
    // Local add comment
    // @ts-ignore
    inputRef?.current?.clear();
    commentRef.current = "";

    setPost((prevPost: any) => {
      return {
        ...prevPost,
        commentsCount: (prevPost.commentsCount || 0) + 1,
        comments: prevPost.comments ? [data, ...prevPost.comments] : [data],
      };
    });
    addComment(postId as string, data);
    setLoading(false);
  };

  const getPostDetails = async () => {
    const currpost = getPostByPostId(postId as string);
    setPost(currpost);
    setStartLoading(false);
  };

  async function getComments() {
    // Local-only: comments already in store/post
    return;
  }

  useEffect(() => {
    getPostDetails();
  }, []);

  const handleNewComment = async (payload: any) => {
    console.log("Got new comment", payload.new);
    if (payload.new) {
      const newComment = { ...payload.new };
      // const res = await getUserData(newComment.userId);
      const res = { data: user, success: true };
      newComment.user = res.success ? res?.data : {};
      setPost((prevPost: any) => {
        return { comments: [newComment, ...prevPost.comments] };
      });
    }
  };

  const onCommentDelete = async (comment: any) => {
    const res = { success: true, msg: "hello" };
    if (res?.success) {
      setPost((prevPost: any) => {
        const updatedPost = { ...prevPost };
        updatedPost.comments = updatedPost.comments.filter(
          (c: { userId: string; content: string; postId: string }) => {
            return !(
              c.userId == comment?.userId &&
              c.postId == comment.postId &&
              c.content == comment.content
            );
          }
        );

        updatedPost.commentsCount = prevPost.commentsCount - 1;

        return updatedPost;
      });
    } else {
      Alert.alert("Comment", res.msg);
    }
  };

  if (startLoading) {
    return (
      <View style={styles.center}>
        <Loading />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        <PostCard
          post={post}
          // item={{ ...post, comments: [{ count: post.comments.length }] }}
          inDetailsPage={true}
        />
        <View style={styles.inputContainer}>
          <Input
            inputRef={inputRef}
            placeholder={"Type comment..."}
            // @ts-ignore
            onChangeText={(value) => (commentRef.current = value)}
            placeholderTextColor={theme.colors.textLight}
            multiline
            containerStyles={{
              flex: 1,
              height: hp(6.2),
              borderRadius: theme.radius.xs,
            }}
          />
          {loading ? (
            <View style={styles.loading}>
              <Loading size={"small"} />
            </View>
          ) : (
            <TouchableOpacity style={styles.sendIcon} onPress={onNewComment}>
              <Send color={theme.colors.primaryDark} />
            </TouchableOpacity>
          )}
        </View>
        <View style={{ marginVertical: 15, gap: 17 }}>
          {post?.comments?.map((comment: any) => (
            <CommentItem
              item={comment}
              onDelete={onCommentDelete}
              key={comment.commentId || comment.content}
            />
          ))}
          {!post?.comments?.length && (
            <Text style={{ color: theme.colors.text, marginLeft: 5 }}>
              Be first to comment!
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default PostDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingVertical: wp(7),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  list: {
    paddingHorizontal: wp(4),
  },
  sendIcon: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 10,
    borderCurve: "continuous",
    height: hp(5.8),
    width: hp(5.8),
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  notFound: {
    fontSize: hp(2.5),
    color: theme.colors.text,
    fontWeight: "bold",
  },
  loading: {
    height: hp(5.8),
    width: hp(5.8),
    justifyContent: "center",
    alignItems: "center",
    transform: [{ scale: 1.3 }],
  },
});
