import {
  Alert,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { theme } from "@/constants/Colors";
import { hp, wp } from "@/lib/commonHelper";
import Avatar from "@/components/ui/Avatar";
import moment from "moment";
import Icon from "@/assets/icons/";
import { Image } from "react-native";
// import { getSupabaseFileUrl } from '../services/imageService'
import { ResizeMode, Video } from "expo-av";
import { Post, QuestionPost } from "@/lib/types";
import Edit from "@/assets/icons/Edit";
import Delete from "@/assets/icons/Delete";
import { Ionicons } from "@expo/vector-icons";
import { usePostsStore } from "@/store/postsStore";
import { useCurrentUserStore } from "@/store/currUserStore";
import { router } from "expo-router";
//import RenderHtml from 'react-native-render-html';

export const PostCard = ({
  post,
  inDetailsPage = false,
}: {
  post: Post;
  inDetailsPage?: boolean;
}) => {
  const { currUserId } = useCurrentUserStore();
  const { updateIsLiked } = usePostsStore();
  const likeHandler = () => {
    // Local-only like toggle
    updateIsLiked(post.postId);
  };

  const openPostDetails = () => {
    router.push({
      pathname: "/(tabs)/community/postDetails",
      params: { postId: post.postId },
    });
  };

  const onDeletePost = async () => {
    const res = { success: true, msg: "hello" };

    if (res.success) {
      router.replace("/(tabs)/community");
    } else {
      Alert.alert("Post", res.msg);
    }
  };

  // //edit post
  // const onEditPost = async (item: any) => {
  //   router.back();
  //   router.push({ pathname: "/(tabs)/community/newPost", params: { ...item } });
  // };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Avatar uri={post.userImage} rounded={theme.radius.xxl} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{post.userName}</Text>
          <Text style={styles.userHandle}>
            {/* @{post.username}*/} · {post.updatedAt}
          </Text>
        </View>
        {!inDetailsPage && (
          <TouchableOpacity onPress={openPostDetails}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#6b7280" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.postText}>{post.content}</Text>
        {post.image && post.image != "" && (
          <Image source={{ uri: post.image }} style={styles.postImage} />
        )}
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.cardEngagementView}>
          <View style={styles.cardEngagementCount}>
            <TouchableOpacity style={styles.actionButton} onPress={likeHandler}>
              {post.isLiked ? (
                <Ionicons name="heart" size={24} color="#222" />
              ) : (
                <Ionicons name="heart-outline" size={24} color="#6b7280" />
              )}
              <Text style={styles.actionText}>{post.likesCount}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardEngagementCount}>
            <TouchableOpacity style={styles.actionButton} onPress={openPostDetails}>
              <Ionicons name="chatbubble-outline" size={24} color="#6b7280" />
              <Text style={styles.actionText}>{post.commentsCount}</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share-outline" size={24} color="#6b7280" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
});

// const PostCard = ({
//   item,
//   currentUser,
//   router,
//   hasShadow = true,
//   showMoreIcon = true,
//   showDelete = false,
//   onDelete = () => {},
//   onEdit = () => {},
// }: {
//   item: QuestionPost;
//   currentUser: any;
//   router: any;
//   hasShadow?: boolean | undefined;
//   showMoreIcon?: boolean;
//   showDelete?: boolean;
//   onDelete: (post: any) => void;
//   onEdit: (post: any) => void;
// }) => {
//   const shadowStyles = {
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadwoOpacity: 0.06,
//     shadowRadius: 6,
//     elevation: 1,
//   };

//   const openPostDetails = () => {
//     if (!showMoreIcon) return null;
//     router.push({
//       pathname: "/(tabs)/community/postDetails",
//       params: { postId: item.id },
//     });
//   };

//   const onShare = async () => {
//     // let content = { message: stripHtmlTags(item?.body) };

//     // if (item?.file) {
//     //   const fileUrl = getSupabaseFileUrl(item.file);  // Lấy URL từ Supabase
//     //   if (fileUrl) {  // Kiểm tra nếu fileUrl không phải là null
//     //     let url = await dowloadFile(fileUrl);
//     //     if (url) {  // Kiểm tra nếu url không phải là null
//     //       //content.url = url;
//     //     }
//     //   }
//     // }
//     // Share.share(content);
//     Share.share({ message: "Share questions post" });
//   };

//   const createAt = moment(item?.created_at).format("MMM D");
//   const likes = [];
//   const liked = false;
//   const handlePostDelete = async () => {
//     Alert.alert("Confirm", "Are you sure you want to delete this post?", [
//       {
//         text: "No",
//         onPress: () => console.log("model cancel delete post"),
//         style: "cancel",
//       },
//       {
//         text: "Yes",
//         onPress: () => onDelete(item), //link với post detail
//         style: "destructive",
//       },
//     ]);
//   };

//   return (
//     <View style={[styles.container, hasShadow && shadowStyles]}>
//       <View style={styles.header}>
//         {/* user info and post time */}
//         <View style={styles.userInfo}>
//           <Avatar
//             size={hp(4.5)}
//             uri={item?.user?.image as string}
//             rounded={theme.radius.md}
//           />
//           <View style={{ gap: 2 }}>
//             <Text style={styles.username}>{item?.user?.name}</Text>
//             <Text style={styles.postTime}>{createAt}</Text>
//           </View>
//         </View>

//         {showMoreIcon && (
//           <TouchableOpacity onPress={openPostDetails}>
//             <Icon
//               name="threeDotsHorizontal"
//               size={hp(3.4)}
//               strokeWidth={3}
//               color={theme.colors.text}
//             />
//           </TouchableOpacity>
//         )}
//         {
//           // only show when your post
//           // showDelete && currentUser.id == item?.userId && (
//           showDelete && (
//             <View style={styles.actions}>
//               {/*edit post when touch will back create post*/}
//               <TouchableOpacity onPress={() => onEdit(item)}>
//                 <Edit name="edit" size={hp(2.5)} color={theme.colors.text} />
//               </TouchableOpacity>
//               {/*delete post */}
//               <TouchableOpacity onPress={handlePostDelete}>
//                 <Delete
//                   name="delete"
//                   size={hp(2.5)}
//                   color={theme.colors.rose}
//                 />
//               </TouchableOpacity>
//             </View>
//           )
//         }
//       </View>
//       {/* post body and media */}
//       <View style={styles.content}>
//         <View style={styles.postBody}>
//           <Text>{item?.body}</Text>
//         </View>
//       </View>
//       {/* post image */}
//       {item?.file && item?.file?.includes("postImages") && (
//         <Image
//           source={require("@/assets/images/onboarding/1.png")}
//           style={styles.postMedia}
//         />
//       )}

//       {/* post video */}
//       {item?.file && item?.file?.includes("postVideos") && (
//         <Video
//           style={[styles.postMedia, { height: hp(30) }]}
//           source={require("@/assets/images/onboarding/1.png")}
//           useNativeControls
//           resizeMode={ResizeMode.COVER}
//           isLooping
//         />
//       )}
//       {/* like, coment, share */}
//       <View style={styles.footer}>
//         <View style={styles.footerButton}>
//           <TouchableOpacity>
//             <Icon
//               name="heart"
//               size={24}
//               fill={liked ? theme.colors.rose : "transparent"}
//               color={liked ? theme.colors.rose : theme.colors.textLight}
//             />
//           </TouchableOpacity>
//           <Text style={styles.count}>{likes?.length}</Text>
//         </View>
//         <View style={styles.footerButton}>
//           <TouchableOpacity onPress={openPostDetails}>
//             <Icon name="comment" size={24} color={theme.colors.textLight} />
//           </TouchableOpacity>
//           <Text style={styles.count}>{0}</Text>
//         </View>
//         <View style={styles.footerButton}>
//           <TouchableOpacity onPress={onShare}>
//             <Icon name="share" size={24} color={theme.colors.textLight} />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default PostCard;

// const styles = StyleSheet.create({
//   container: {
//     gap: 10,
//     marginBottom: 15,
//     borderRadius: theme.radius.xxl * 1.1,
//     borderCurve: "continuous",
//     padding: 10,
//     paddingVertical: 12,
//     backgroundColor: "white",
//     borderWidth: 0.5,
//     borderColor: theme.colors.gray,
//     shadowColor: "#000",
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   userInfo: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//   },
//   username: {
//     fontSize: hp(1.7),
//     color: theme.colors.textDark,
//     fontWeight: "500",
//   },
//   postTime: {
//     fontSize: hp(1.4),
//     color: theme.colors.textLight,
//     fontWeight: "500",
//   },
//   content: {
//     gap: 10,
//   },
//   postMedia: {
//     height: hp(40),
//     width: "100%",
//     borderRadius: theme.radius.xl,
//     borderCurve: "continuous",
//   },
//   postBody: {
//     marginLeft: 5,
//   },
//   footer: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 15,
//   },
//   footerButton: {
//     marginLeft: 5,
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 18,
//   },
//   count: {
//     color: theme.colors.text,
//     fontSize: hp(1.8),
//   },
//   actions: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 18,
//   },
// });
