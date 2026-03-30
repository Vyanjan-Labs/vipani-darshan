export interface User {
  id: number;
  name: string;
  phone: string;
  city: string;
  role: "poster" | "admin";
  shop_name?: string;
  created_at: string;
}

export interface Listing {
  id: number;
  user_id: number;
  title: string;
  description?: string;
  category: string;
  price?: number;
  original_price?: number;
  images: string[];
  city: string;
  locality?: string;
  contact_number: string;
  status: "active" | "sold" | "removed";
  created_at: string;
}

export interface SellerProfile {
  name: string;
  address: string;
  sex: string;
  dob: string;
  location: { lat: number; lng: number } | null;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  role: "buyer" | "seller" | null;
  sellerProfile: SellerProfile | null;
  setAuth: (user: User, token: string) => void;
  setRole: (role: "buyer" | "seller") => void;
  setSellerProfile: (profile: SellerProfile) => void;
  logout: () => void;
}
