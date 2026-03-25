/**
 * Layout class fragments — Tailwind utilities composed once (no magic strings in pages).
 */
export const shell = {
  /** Main content width (listings, home) */
  wide: "max-w-5xl mx-auto px-4 sm:px-6",
  /** Forms (post, login card) */
  narrow: "max-w-xl mx-auto px-4 sm:px-6",
  /** Listing detail */
  article: "max-w-3xl mx-auto px-4 sm:px-6",
} as const;

export const section = {
  hero: "pt-10 pb-12 sm:pt-14 sm:pb-16",
  main: "py-10 sm:py-12",
  page: "py-8 sm:py-10",
} as const;

/** Home search row: min width at `sm` breakpoint (design token, px in class). */
export const HOME_SEARCH_INPUT_WIDTH = "min-w-0 sm:min-w-[220px]" as const;

/**
 * Listing detail hero image wrapper — aspect + max height at `sm+` (420px cap in class for Tailwind JIT).
 */
export const LISTING_DETAIL_IMAGE_WRAP =
  "aspect-[4/3] w-full overflow-hidden bg-default-100 sm:aspect-[16/9] sm:max-h-[420px]" as const;
