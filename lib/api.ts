import axios from "axios";
import { getPublicApiBaseUrl } from "@/config/env";
import { STORAGE_KEYS } from "@/config/storage-keys";
import type { User } from "@/types";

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

export const sendOtp = (phone: string) => api.post("/auth/send-otp", { phone });

export const verifyOtp = (phone: string, otp: string) =>
  api.post("/auth/verify-otp", { phone, otp });

export const register = (data: {
  name: string;
  phone: string;
  city: string;
  shop_name?: string;
}) => api.post("/auth/register", data);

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
