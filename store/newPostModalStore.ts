import { create } from "zustand";

type NewPostModalStore = {
  isPostModalOpen: boolean;
  setIsPostModalOpen: (value: boolean) => void;
  category: string;
  setCategory: (value: string) => void;
};

export const useNewPostModalStore = create<NewPostModalStore>()((set) => ({
  isPostModalOpen: false,
  setIsPostModalOpen: (value: boolean) =>
    set((state) => ({ isPostModalOpen: value })),
  category: '',
  setCategory: (value: string) =>
    set((state) => ({ ...state, category: value })),
}));
