import { ImagePickerAsset } from "expo-image-picker";

export type User = {
  name: string;
  phoneNumber: string;
  image: ImagePickerAsset | null | string;
  bio: string;
  address: string;
  email: string;
};

export type QuestionPost = {
  id: string;
  created_at: string;
  user: User;
  body: string;
  file: string;
};

export type Post = {
  postId: string;
  categoryId?: string;
  userId: string;
  userName: string;
  content: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
  likesCount: number;
  commentsCount: number;
  url: string;
  userImage: string;
  isLiked: boolean;
  comments?: Comment[];
};

export type Category = {
  categoryId: string;
  name: string;
  description: string;
  createdAt: string;
};

export type Comment = {
  commentId: string;
  postId: string;
  userId: string;
  userImage: string;
  userName?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};
