import { Category, Comment, Post } from "@/lib/types";

export const mockCategories: Category[] = [
  { categoryId: "0", name: "All", description: "", createdAt: new Date().toISOString() },
  { categoryId: "1", name: "Strength", description: "Build strength", createdAt: new Date().toISOString() },
  { categoryId: "2", name: "Cardio", description: "Improve endurance", createdAt: new Date().toISOString() },
  { categoryId: "3", name: "Yoga", description: "Flexibility & calm", createdAt: new Date().toISOString() },
  { categoryId: "4", name: "Weight Loss", description: "Cut fat", createdAt: new Date().toISOString() },
];

const now = () => new Date().toISOString();

const c = (overrides: Partial<Comment>): Comment => ({
  commentId: Math.random().toString(36).slice(2),
  postId: overrides.postId || "",
  userId: overrides.userId || "1",
  userImage:
    overrides.userImage ||
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=256&q=80",
  userName: overrides.userName || "Alex",
  content: overrides.content || "Nice!",
  createdAt: overrides.createdAt || now(),
  updatedAt: overrides.updatedAt || now(),
});

const p = (overrides: Partial<Post>): Post => ({
  postId: overrides.postId || Math.random().toString(36).slice(2),
  categoryId: overrides.categoryId || "1",
  userId: overrides.userId || "1",
  userName: overrides.userName || "Nihar",
  content: overrides.content || "Welcome to the community!",
  image:
    overrides.image ||
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=1080&q=80",
  createdAt: overrides.createdAt || now(),
  updatedAt: overrides.updatedAt || now(),
  likesCount: overrides.likesCount ?? 3,
  commentsCount: overrides.commentsCount ?? 1,
  url: overrides.url || "",
  userImage:
    overrides.userImage ||
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=256&q=80",
  isLiked: overrides.isLiked ?? false,
  comments: overrides.comments || [],
});

export const mockPosts: Post[] = [
  p({
    postId: "post-1",
    categoryId: "1",
    userName: "Nihar",
    content: "Hit a new PR on deadlifts today! 💪",
    likesCount: 10,
    comments: [c({ postId: "post-1", content: "Beast mode!" })],
    commentsCount: 1,
  }),
  p({
    postId: "post-2",
    categoryId: "2",
    userName: "Jane",
    content: "5K run in 28:43 today. Feeling great! 🏃‍♂️",
    likesCount: 6,
    commentsCount: 0,
  }),
  p({
    postId: "post-3",
    categoryId: "3",
    userName: "Alex",
    content: "Morning yoga routine for flexibility. 🧘‍♂️",
    likesCount: 4,
    commentsCount: 0,
  }),
];
