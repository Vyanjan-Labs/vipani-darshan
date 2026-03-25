/**
 * Numeric / protocol limits — validation, debouncing, uploads.
 */
export const LIMITS = {
  PHONE_DIGITS: 10,
  OTP_DIGITS: 6,
  MAX_LISTING_IMAGES: 5,
} as const;

export const TIMING = {
  /** Debounce for listing search + filter API calls */
  LISTING_SEARCH_DEBOUNCE_MS: 300,
} as const;

export const HTTP = {
  STATUS_NOT_FOUND: 404,
} as const;
