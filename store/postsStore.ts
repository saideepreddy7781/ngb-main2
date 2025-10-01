import { Category, Comment, Post } from "@/lib/types";
import { create } from "zustand";

type PostsStore = {
  newPost: Post;
  setNewPost: (value: Post) => void;
  posts: Post[];
  setPosts: (value: Post[]) => void;
  addPost: (value: Post) => void;
  addComment: (postId: string, comment: Comment) => void;
  updateIsLiked: (postId: string) => void;
  getPostByPostId: (postId: string) => Post | undefined;
  selectedCategory: Category;
  setSelectedCategory: (value: Category) => void;
};

export const usePostsStore = create<PostsStore>()((set, get) => ({
  posts: [],
  newPost: {
    postId: "",
    userId: "",
    userName: "",
    content: "",
    createdAt: "",
    updatedAt: "",
    likesCount: 0,
    commentsCount: 0,
    url: "",
    userImage: "",
    isLiked: false,
    comments: [],
  },
  setNewPost: (value: Post) => set((state) => ({ ...state, ...value })),
  setPosts: (value: Post[]) => set(() => ({ posts: value })),
  addPost: (value: Post) =>
    set((state) => ({
      posts: [
        {
          ...value,
          postId: value.postId || Date.now().toString(),
          createdAt: value.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          likesCount: value.likesCount ?? 0,
          commentsCount: value.commentsCount ?? (value.comments?.length || 0),
          isLiked: value.isLiked ?? false,
          comments: value.comments || [],
        },
        ...state.posts,
      ],
    })),
  addComment: (postId: string, comment: Comment) =>
    set((state) => ({
      posts: state.posts.map((p) => {
        if (p.postId === postId) {
          const comments = [comment, ...(p.comments || [])];
          return {
            ...p,
            comments,
            commentsCount: (p.commentsCount || 0) + 1,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      }),
    })),
  updateIsLiked: (postId: string) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.postId === postId) {
          const isLiked = !post.isLiked;
          const likesCount = isLiked
            ? post.likesCount + 1
            : Math.max(0, post.likesCount - 1);
          return { ...post, isLiked, likesCount };
        } else {
          return post;
        }
      }),
    }));
  },
  getPostByPostId: (postId: string) => {
    const { posts } = get();
    return posts.find((post) => post.postId == postId);
  },
  selectedCategory: {
    name: "All",
    categoryId: "0",
    description: "",
    createdAt: "",
  },
  setSelectedCategory: (value: Category) =>
    set((state) => {
      return { ...state, selectedCategory: value };
    }),
}));
