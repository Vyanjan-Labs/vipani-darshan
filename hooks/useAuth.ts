import { create } from "zustand";
import { STORAGE_KEYS } from "@/config/storage-keys";
import type { AuthState, User } from "@/types";

const getPersistedRole = (): "buyer" | "seller" | null => {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEYS.USER_ROLE);
  if (stored === "buyer" || stored === "seller") return stored;
  return null;
};

export const useAuth = create<AuthState>((set) => ({
  user: null,
  token: null,
  role: getPersistedRole(),
  setAuth: (user: User, token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    }
    set({ user, token });
  },
  setRole: (role: "buyer" | "seller") => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
    }
    set({ role });
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
    }
    set({ user: null, token: null, role: null });
  },
}));
