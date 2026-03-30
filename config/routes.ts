/**
 * App routes — use for links and redirects only.
 */
export const ROUTES = {
  home: "/",
  login: "/login",
  post: "/post",
  myListings: "/my-listings",
  roleSelect: "/role-select",
  sellerSetup: "/seller-setup",
  seller: "/seller",
  listing: (id: number) => `/listing/${id}` as const,
} as const;
