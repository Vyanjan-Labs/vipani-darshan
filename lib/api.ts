import axios from "axios";
import { getPublicApiBaseUrl } from "@/config/env";
import { STORAGE_KEYS } from "@/config/storage-keys";
import type { Rating, RatingSummary, User } from "@/types";

export const api = axios.create({
  baseURL: getPublicApiBaseUrl(),
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data: {
  name: string;
  phone: string;
  city?: string;
  address?: string;
  shop_name?: string;
  is_buyer?: boolean;
  is_seller?: boolean;
  /** ISO date YYYY-MM-DD — required when is_seller is true */
  date_of_birth?: string;
  sex?: "male" | "female" | "other" | "prefer_not_to_say";
}) => api.post("/auth/register", data);

/** After Firebase Phone Auth — exchange ID token for app JWT. */
export const firebaseLogin = (idToken: string) =>
  api.post<{ access_token: string; user: User }>("/auth/firebase/login", {
    id_token: idToken,
  });

/** Register with Firebase-verified phone + same profile fields as `register`. */
export const firebaseRegister = (data: {
  id_token: string;
  name: string;
  phone: string;
  city?: string;
  address?: string;
  shop_name?: string;
  is_buyer?: boolean;
  is_seller?: boolean;
  date_of_birth?: string;
  sex?: "male" | "female" | "other" | "prefer_not_to_say";
}) => api.post<{ access_token: string; user: User }>("/auth/firebase/register", data);

export const submitSellerVerification = (data: {
  pan_number: string;
  aadhaar_number: string;
  date_of_birth?: string;
  sex?: "male" | "female" | "other" | "prefer_not_to_say";
}) => api.post("/users/me/seller-verification", data);

export const getListings = (params?: {
  city?: string;
  category?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  skip?: number;
  limit?: number;
}) => api.get("/listings", { params });

export const getListing = (id: number) => api.get(`/listings/${id}`);

export const createListing = (data: {
  title: string;
  description?: string;
  category: string;
  price?: number;
  original_price?: number;
  city: string;
  locality?: string;
  contact_number: string;
}) => api.post("/listings", data);

export const uploadListingImages = (listingId: number, files: File[]) => {
  const form = new FormData();
  files.forEach((f) => form.append("files", f));
  return api.post(`/listings/${listingId}/images`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateListing = (id: number, data: object) => api.patch(`/listings/${id}`, data);

export const deleteListing = (id: number) => api.delete(`/listings/${id}`);

export const getCategories = () => api.get("/listings/categories");

export const getMe = () => api.get<User>("/users/me");
export const getMyListings = () => api.get("/users/me/listings");

export const getMyRatingSummary = () => api.get<RatingSummary>("/users/me/rating-summary");

export const getUserRatingSummary = (userId: number) =>
  api.get<RatingSummary>(`/users/${userId}/rating-summary`);

export const createListingRating = (
  listingId: number,
  data: {
    reputation_scope: "seller" | "buyer";
    stars: number;
    comment?: string;
  }
) => api.post<Rating>(`/listings/${listingId}/ratings`, data);

/** Edit your own rating on this listing (send reputation_scope + at least stars or comment). */
export const updateListingRating = (
  listingId: number,
  data: {
    reputation_scope: "seller" | "buyer";
    stars?: number;
    comment?: string | null;
  }
) => api.patch<Rating>(`/listings/${listingId}/ratings`, data);

export const getListingRatings = (listingId: number) =>
  api.get<Rating[]>(`/listings/${listingId}/ratings`);
