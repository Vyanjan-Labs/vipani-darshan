"use client";

import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";

const S = STRINGS.roleSelect;

const BuyerFeatureIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4 shrink-0 text-amber-400"
  >
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

const SellerFeatureIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4 shrink-0 text-indigo-400"
  >
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

export default function RoleSelectPage() {
  const router = useRouter();
  const { setRole } = useAuth();

  const handleBuyer = () => {
    setRole("buyer");
    router.push(ROUTES.home);
  };

  const handleSeller = () => {
    // Only set the role upon completion of the setup, or here if we want to bypass later.
    // For now we navigate to the setup page.
    router.push(ROUTES.sellerSetup);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--vipani-page)" }}>
      <AppNavbar />

      {/* Page heading */}
      <div className="mx-auto max-w-4xl px-4 pb-8 pt-12 text-center sm:px-6 sm:pt-16 role-heading-enter">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-default-600 shadow-sm ring-1 ring-default-200 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          Just one more step
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-default-900 sm:text-4xl">
          {S.heading}
        </h1>
        <p className="mt-3 text-base text-default-500 sm:text-lg">{S.subheading}</p>
      </div>

      {/* Banner cards */}
      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* ── BUYER BANNER ── */}
          <button
            id="role-buyer-btn"
            type="button"
            onClick={handleBuyer}
            className="group banner-slide-left relative flex flex-col overflow-hidden rounded-3xl border border-amber-200/60 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-200/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50"
            aria-label="Select buyer role"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100" />
            {/* Decorative blob */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-amber-300/20 blur-3xl transition-transform duration-500 group-hover:scale-125" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-orange-300/20 blur-2xl" />

            <div className="relative flex flex-col p-8">
              {/* Icon */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-300/40 icon-float">
                <svg viewBox="0 0 24 24" fill="white" className="h-8 w-8">
                  <path d="M6.00488 9H19.9433L20.4433 7H8.00488V5H21.7241C22.2764 5 22.7241 5.44772 22.7241 6C22.7241 6.08176 22.7141 6.16322 22.6942 6.24254L20.1942 16.2425C20.083 16.6877 19.683 17 19.2241 17H5.00488C4.4526 17 4.00488 16.5523 4.00488 16V4H2.00488V2H5.00488C5.55717 2 6.00488 2.44772 6.00488 3V9ZM6.00488 23C4.90031 23 4.00488 22.1046 4.00488 21C4.00488 19.8954 4.90031 19 6.00488 19C7.10945 19 8.00488 19.8954 8.00488 21C8.00488 22.1046 7.10945 23 6.00488 23ZM18.0049 23C16.9003 23 16.0049 22.1046 16.0049 21C16.0049 19.8954 16.9003 19 18.0049 19C19.1095 19 20.0049 19.8954 20.0049 21C20.0049 22.1046 19.1095 23 18.0049 23Z" />
                </svg>
              </div>

              {/* Text */}
              <h2 className="font-display text-2xl font-bold text-amber-900 sm:text-3xl">
                {S.buyerTitle}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-amber-700/80">
                {S.buyerSubtitle}
              </p>

              {/* Features */}
              <ul className="mt-6 space-y-2.5">
                {S.buyerFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-amber-800">
                    <BuyerFeatureIcon />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-amber-300/50 transition-all duration-200 group-hover:shadow-lg group-hover:shadow-amber-400/60">
                  {S.buyerCta}
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1">
                    <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>

              {/* Bottom badge */}
              <p className="mt-4 text-center text-xs font-medium text-amber-600/70">
                Free · No sign-up required
              </p>
            </div>
          </button>

          {/* ── SELLER BANNER ── */}
          <button
            id="role-seller-btn"
            type="button"
            onClick={handleSeller}
            className="group banner-slide-right relative flex flex-col overflow-hidden rounded-3xl border border-indigo-200/60 text-left shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/50"
            aria-label="Select seller role"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900" />
            {/* Decorative blobs */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-indigo-500/25 blur-3xl transition-transform duration-500 group-hover:scale-125" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-violet-500/20 blur-2xl" />
            {/* Stars sprinkle */}
            <div className="pointer-events-none absolute right-6 top-6 text-indigo-400/30 text-3xl select-none">✦</div>
            <div className="pointer-events-none absolute right-14 top-14 text-violet-400/20 text-lg select-none">✦</div>

            <div className="relative flex flex-col p-8">
              {/* Icon */}
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-400 to-violet-500 shadow-lg shadow-indigo-600/40 icon-float" style={{ animationDelay: "0.5s" }}>
                <svg viewBox="0 0 24 24" fill="white" className="h-8 w-8">
                  <path d="M21 13v7a1 1 0 01-1 1H4a1 1 0 01-1-1v-7H2v-2l1-5h18l1 5v2h-1zM5 13v6h14v-6H5zm-.96-2h15.92l-.6-3H4.64l-.6 3zM6 14h8v3H6v-3zM3 3h18v2H3V3z" />
                </svg>
              </div>

              {/* Text */}
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {S.sellerTitle}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-indigo-300/90">
                {S.sellerSubtitle}
              </p>

              {/* Features */}
              <ul className="mt-6 space-y-2.5">
                {S.sellerFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-indigo-100">
                    <SellerFeatureIcon />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-700/40 transition-all duration-200 group-hover:shadow-lg group-hover:shadow-indigo-500/50">
                  {S.sellerCta}
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1">
                    <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>

              {/* Bottom badge */}
              <p className="mt-4 text-center text-xs font-medium text-indigo-400/70">
                Reach buyers in your neighbourhood
              </p>
            </div>
          </button>
        </div>

        {/* Skip link */}
        <p className="mt-8 text-center text-xs text-default-400">
          Not sure?{" "}
          <button
            id="role-skip-btn"
            type="button"
            onClick={handleBuyer}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Browse as buyer for now
          </button>
        </p>
      </div>
    </div>
  );
}
