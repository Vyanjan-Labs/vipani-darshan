"use client";

import { useEffect } from "react";
import { getMe } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { STORAGE_KEYS } from "@/config/storage-keys";

/**
 * Restores session from stored token on load (client only).
 */
export function AuthHydrate() {
  const setAuth = useAuth((s) => s.setAuth);
  const logout = useAuth((s) => s.logout);

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (!token) return;

    getMe()
      .then((res) => {
        setAuth(res.data, token);
      })
      .catch(() => {
        logout();
      });
  }, [setAuth, logout]);

  return null;
}
