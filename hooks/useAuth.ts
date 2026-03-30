import { create } from "zustand";
import { STORAGE_KEYS } from "@/config/storage-keys";
import type { AuthState, User, SellerOnboardingData } from "@/types";

const getPersistedRole = (): "buyer" | "seller" | null => {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEYS.USER_ROLE);
  if (stored === "buyer" || stored === "seller") return stored;
  return null;
};

const getPersistedSellerProfile = (): SellerOnboardingData | null => {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEYS.SELLER_PROFILE);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
};

export const useAuth = create<AuthState>((set) => ({
  user: null,
  token: null,
  role: getPersistedRole(),
  sellerProfile: getPersistedSellerProfile(),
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
  setSellerProfile: (sellerProfile: SellerOnboardingData) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.SELLER_PROFILE, JSON.stringify(sellerProfile));
    }
    set({ sellerProfile });
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
      localStorage.removeItem(STORAGE_KEYS.SELLER_PROFILE);
    }
    set({ user: null, token: null, role: null, sellerProfile: null });
  },
}));
