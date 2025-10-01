import { create } from "zustand";

type CurrentUserStore = {
  currUserId: number;
  currUserName: string,
  currUserImage: string;
};

export const useCurrentUserStore = create<CurrentUserStore>()((set) => ({
    currUserId: 1,
    currUserImage: "https://www.proteini.si/images/b660bbaca96141dca48fc70d869a599a/1.jpg?v24?v2",
    currUserName: "Nihar"
  //   setIsPostModalOpen: (value: boolean) =>
  //     set((state) => ({ isPostModalOpen: value })),
}));
