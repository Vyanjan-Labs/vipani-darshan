import { create } from "zustand";
import { STORAGE_KEYS } from "@/config/storage-keys";
import type { AuthState, User } from "@/types";

export const useAuth = create<AuthState>((set) => ({
  user: null,
  token: null,
  setAuth: (user: User, token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    }
    set({ user, token });
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    }
    set({ user: null, token: null });
  },
}));
