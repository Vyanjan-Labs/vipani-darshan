import type { Listing } from "@/types";

/**
 * Dummy listings — used as fallback when the API returns no data.
 * Images are sourced from Unsplash (free to use, no auth needed).
 */
export const DUMMY_LISTINGS: Listing[] = [
  {
    id: 1001,
    user_id: 1,
    title: "Nike Air Max 270 — Brand New, Unused Stock",
    description:
      "Pair of Nike Air Max 270 sneakers, size UK 9. Purchased in bulk for shop display, never worn. Box intact.",
    category: "Footwear",
    price: 4999,
    original_price: 8995,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Mumbai",
    locality: "Bandra West",
    contact_number: "9876543210",
    status: "active",
    created_at: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 1002,
    user_id: 2,
    title: "Bosch 18V Cordless Drill Kit — Excess Inventory",
    description:
      "Professional cordless drill with 2 batteries and charger. Hardware shop clearance — full warranty remaining.",
    category: "Tools & Hardware",
    price: 6500,
    original_price: 11000,
    images: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Pune",
    locality: "Shivajinagar",
    contact_number: "9765432100",
    status: "active",
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 1003,
    user_id: 3,
    title: "Himalaya Neem Face Wash (200ml) — 24 Pieces",
    description:
      "Pharmacy stock clearance. 24 sealed pieces, MFD Jan 2025, expiry Jan 2027. Bulk lot only.",
    category: "Health & Beauty",
    price: 1440,
    original_price: 2400,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Bengaluru",
    locality: "Koramangala",
    contact_number: "9654321009",
    status: "active",
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 1004,
    user_id: 4,
    title: "Cotton Kurta Set — 12 Pieces (Mixed Sizes)",
    description:
      "Ethnic wear shop surplus. 12 hand-block-printed cotton kurta sets, sizes S–XL. Superb quality, urgent clearance.",
    category: "Clothing",
    price: 7200,
    original_price: 14400,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Jaipur",
    locality: "Johari Bazaar",
    contact_number: "9543210098",
    status: "active",
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: 1005,
    user_id: 5,
    title: "Nikon D3500 DSLR Camera — Demo Unit",
    description:
      "Camera store demo unit, shutter count < 500. Comes with original box, 18-55mm kit lens, charger and strap.",
    category: "Electronics",
    price: 22000,
    original_price: 34995,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Delhi",
    locality: "Nehru Place",
    contact_number: "9432100987",
    status: "active",
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 1006,
    user_id: 6,
    title: "Prestige Induction Cooktop PIC 16.0 — Shop Display",
    description:
      "Kitchenware store display piece. Works perfectly, minor cosmetic marks on top glass. Full 1-year warranty.",
    category: "Home & Kitchen",
    price: 2200,
    original_price: 3495,
    images: [
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Hyderabad",
    locality: "Kukatpally",
    contact_number: "9321009876",
    status: "active",
    created_at: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
  {
    id: 1007,
    user_id: 7,
    title: "Wilson Pro Staff Tennis Racket — Surplus Stock",
    description:
      "Sports shop excess. 3 rackets available, grip size 4½. Unstrung, fresh from manufacturer packaging.",
    category: "Sports",
    price: 4500,
    original_price: 7500,
    images: [
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Chennai",
    locality: "Anna Nagar",
    contact_number: "9210098765",
    status: "active",
    created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
  {
    id: 1008,
    user_id: 8,
    title: "Mi 43\" 4K Smart TV — Unboxed Return",
    description:
      "Customer return within 2 days of purchase. Panel is flawless, remote and stand included. Original bill provided.",
    category: "Electronics",
    price: 19999,
    original_price: 28999,
    images: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Ahmedabad",
    locality: "Satellite",
    contact_number: "9100987654",
    status: "active",
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
  {
    id: 1009,
    user_id: 9,
    title: "Organic Basmati Rice 25kg — Grocery Clearance",
    description:
      "Premium aged organic basmati, 25 kg sealed bag. Kirana store closing sale. Manufactured Dec 2024.",
    category: "Grocery",
    price: 2100,
    original_price: 3200,
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Lucknow",
    locality: "Hazratganj",
    contact_number: "9009876543",
    status: "active",
    created_at: new Date(Date.now() - 9 * 86400000).toISOString(),
  },
  {
    id: 1010,
    user_id: 10,
    title: "Wooden Study Table — Showroom Piece",
    description:
      "Solid sheesham wood study table with drawer and bookshelf. Minor scratch on side panel. Moving sale.",
    category: "Furniture",
    price: 5800,
    original_price: 9500,
    images: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Surat",
    locality: "Adajan",
    contact_number: "8998765432",
    status: "active",
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 1011,
    user_id: 11,
    title: "boAt Airdopes 141 TWS Earbuds — 10 Units",
    description:
      "Wholesale lot, all sealed boxes. Electronics shop bulk purchase excess. IPX4 rated, 42h total playback.",
    category: "Electronics",
    price: 5990,
    original_price: 8990,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Kolkata",
    locality: "Park Street",
    contact_number: "8887654321",
    status: "active",
    created_at: new Date(Date.now() - 11 * 86400000).toISOString(),
  },
  {
    id: 1012,
    user_id: 12,
    title: "Jute Shopping Bags — 500 Pieces (Custom Print)",
    description:
      "Eco-friendly jute bags with brand print. Event cancelled, whole lot available. 12×14 inch, 6oz natural jute.",
    category: "Wholesale & Bulk",
    price: 8750,
    original_price: 15000,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80&auto=format&fit=crop",
    ],
    city: "Nagpur",
    locality: "Sitabuldi",
    contact_number: "8776543210",
    status: "active",
    created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
];
