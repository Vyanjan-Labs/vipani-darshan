export interface BuyerProfile {
  id: number;
  created_at: string;
  updated_at: string;
}

export interface SellerProfile {
  id: number;
  shop_name?: string | null;
  date_of_birth?: string | null;
  sex?: string | null;
  verification_status: string;
  created_at: string;
  updated_at: string;
  age?: number | null;
}

export interface User {
  id: number;
  name: string;
  phone: string;
  city?: string | null;
  address?: string | null;
  firebase_uid?: string | null;
  is_buyer: boolean;
  is_seller: boolean;
  buyer_profile?: BuyerProfile | null;
  seller_profile?: SellerProfile | null;
  created_at: string;
  updated_at: string;
}

export interface Listing {
  id: number;
  user_id: number;
  buyer_user_id?: number | null;
  title: string;
  description?: string | null;
  category: string;
  price?: number | null;
  original_price?: number | null;
  images: string[];
  city: string;
  locality?: string | null;
  contact_number: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Rating {
  id: number;
  listing_id: number;
  from_user_id: number;
  to_user_id: number;
  reputation_scope: string;
  stars: number;
  comment?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface RatingSummary {
  as_seller_avg?: number | null;
  as_seller_count: number;
  as_buyer_avg?: number | null;
  as_buyer_count: number;
}

export interface SellerOnboardingData {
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
  sellerProfile: SellerOnboardingData | null;
  setAuth: (user: User, token: string) => void;
  setRole: (role: "buyer" | "seller") => void;
  setSellerProfile: (profile: SellerOnboardingData) => void;
  logout: () => void;
}

