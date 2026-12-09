import { create } from "zustand";
import { devtools } from "zustand/middleware";

const useAuthStore = create(
  devtools((set) => ({
    user: null,
    isAuth: false,
    loginUser: ({ user }) => set({ user, isAuth: true }),
    registerUser: ({ user }) => set({ user, isAuth: true }),
  })),
);

export default useAuthStore;
