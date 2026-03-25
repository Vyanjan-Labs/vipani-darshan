/**
 * Cities for listing filters (home) — no "Other" so filters stay concrete.
 */
export const LISTING_FILTER_CITIES = [
  "Delhi",
  "Gurugram",
  "Noida",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Agra",
  "Meerut",
] as const;

/**
 * Cities for registration / profile — includes "Other".
 */
export const REGISTRATION_CITIES = [...LISTING_FILTER_CITIES, "Other"] as const;

export type RegistrationCity = (typeof REGISTRATION_CITIES)[number];
