/**
 * Browser storage keys — single source of truth (no string literals in app code).
 */
export const STORAGE_KEYS = {
  AUTH_TOKEN: "vipani_token",
  USER_ROLE: "vipani_role",
  SELLER_PROFILE: "vipani_seller_profile",
} as const;
