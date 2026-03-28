export interface BuyerProfile {
  id: number;
  created_at: string;
  updated_at: string;
}

export type SellerSex = "male" | "female" | "other" | "prefer_not_to_say";

export interface SellerProfile {
  id: number;
  shop_name?: string;
  date_of_birth?: string;
  sex?: SellerSex;
  /** Derived on the server from date_of_birth; not stored. */
  age?: number | null;
  verification_status: "none" | "pending" | "verified" | "rejected";
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  phone: string;
  city?: string | null;
  address?: string | null;
  firebase_uid?: string | null;
  /** Browse / contact sellers — phone auth via Firebase. */
  is_buyer: boolean;
  /** Post listings — requires KYC when `is_seller` is used for selling. */
  is_seller: boolean;
  buyer_profile?: BuyerProfile | null;
  seller_profile?: SellerProfile | null;
  created_at: string;
  updated_at: string;
}

/** Which reputation line this rating updates for the person being rated. */
export type ReputationScope = "seller" | "buyer";

export interface RatingSummary {
  as_seller_avg: number | null;
  as_seller_count: number;
  as_buyer_avg: number | null;
  as_buyer_count: number;
}

export interface Rating {
  id: number;
  listing_id: number;
  /** Who submitted the stars (always a users.id). */
  from_user_id: number;
  /** Who the stars are about / who receives this score (always a users.id). */
  to_user_id: number;
  reputation_scope: ReputationScope;
  stars: number;
  comment?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export interface Listing {
  id: number;
  user_id: number;
  buyer_user_id?: number | null;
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
  updated_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}
