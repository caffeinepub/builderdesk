import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dummyUser } from "../data/dummy";
import type { User } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string): Promise<boolean> => {
        // Simulate API call delay
        await new Promise((res) => setTimeout(res, 800));
        // Accept any non-empty credentials for demo
        if (email.trim() && password.length >= 4) {
          const user: User = { ...dummyUser, email };
          set({ user, isAuthenticated: true });
          return true;
        }
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: "builderdesk-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
