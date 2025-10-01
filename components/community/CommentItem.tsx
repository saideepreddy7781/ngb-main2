import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "@/constants/Colors";
import { hp } from "@/lib/commonHelper";
import Avatar from "@/components/ui/Avatar";
import moment from "moment";
import Delete from "@/assets/icons/Delete";
import { Comment } from "@/lib/types";
import { useCurrentUserStore } from "@/store/currUserStore";
// import { Delete, DeleteIcon, Trash2 } from "lucide-react-native";
// import { useAuth } from "@/hooks/useAuth";

const CommentItem = ({
  item,
  onDelete,
}: {
  item: Comment;
  onDelete: (comment: any) => any;
}) => {

  const {currUserId} = useCurrentUserStore();
  const created_at = moment(item?.createdAt).format("MMM d");

  const canDelete = item?.userId == (currUserId.toString());

  const handleDelete = async () => {
    Alert.alert("Delete comment", "Are you sure you want to do this?", [
      {
        text: "Cancel",
        onPress: () => console.log("Modal cancelled"),
        style: "cancel",
      },
      {
        text: "Delete",
        onPress: () => onDelete(item),
        style: "destructive",
      },
    ]);
  };
  return (
    <View style={styles.container}>
      <Avatar uri={item?.userImage} />
      <View style={styles.content}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={styles.nameContainer}>
            <Text style={styles.text}>{item?.userName}</Text>
            <Text style={styles.text}>•</Text>
            <Text style={[styles.text, { color: theme.colors.textLight }]}>
              {created_at}
            </Text>
          </View>
          {canDelete && (
            <TouchableOpacity onPress={handleDelete}>
              <Delete size={20} color={theme.colors.rose} />
            </TouchableOpacity>
          )}
        </View>
        <Text style={[styles.text, { fontWeight: "normal" }]}>
          {item?.content}
        </Text>
      </View>
    </View>
  );
};

export default CommentItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    gap: 7,
  },
  content: {
    backgroundColor: "rgba(0,0,0,0.06)",
    flex: 1,
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: theme.radius.md,
    borderCurve: "continuous",
  },
  highlight: {
    borderWidth: 0.2,
    backgroundColor: "white",
    borderColor: theme.colors.dark,
    shadowColor: theme.colors.dark,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  text: {
    fontSize: hp(1.6),
    fontWeight: "bold",
    color: theme.colors.textDark,
  },
});