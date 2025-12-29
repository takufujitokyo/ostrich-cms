import { create } from "zustand";

interface UserStore {
  userId: string | null;
  setUserId: (userId: string) => void;
  resetUserId: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  userId: null,
  setUserId: (userId: string) => set({ userId }),
  resetUserId: () => set({ userId: null }),
}));
