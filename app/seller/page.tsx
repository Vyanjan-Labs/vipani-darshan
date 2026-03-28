"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Chip } from "@heroui/react";
import { getMyListings, updateListing } from "@/lib/api";
import type { Listing } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ListingCard } from "@/components/listings/ListingCard";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { DUMMY_LISTINGS } from "@/lib/dummy-data";
import { shell, section } from "@/design/layout";
import { RiAddLine, RiStore2Line, RiCheckboxCircleLine, RiLineChartLine } from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

const S = STRINGS.seller;

export default function SellerPage() {
  const router = useRouter();
  const { user, role } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyListings()
      .then((r) => {
        const data: Listing[] = r.data ?? [];
        setListings(data.length > 0 ? data : DUMMY_LISTINGS.slice(0, 6));
      })
      .catch(() => setListings(DUMMY_LISTINGS.slice(0, 6)))
      .finally(() => setLoading(false));
  }, []);

  const markSold = async (id: number) => {
    try {
      await updateListing(id, { status: "sold" });
    } catch {
      /* swallow — update UI optimistically */
    }
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "sold" } : l))
    );
  };

  const activeCount = listings.filter((l) => l.status === "active").length;
  const soldCount = listings.filter((l) => l.status === "sold").length;

  return (
    <div className="min-h-screen pb-16" style={{ background: "var(--vipani-page)" }}>
      <AppNavbar />

      {/* ── Hero header ── */}
      <div className="relative overflow-hidden border-b border-indigo-200/60">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900" />
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-1/3 h-40 w-40 rounded-full bg-violet-500/15 blur-2xl" />
        <div className="pointer-events-none absolute right-8 top-8 text-4xl text-indigo-400/20 select-none">✦</div>
        <div className="pointer-events-none absolute right-20 top-20 text-lg text-violet-400/15 select-none">✦</div>

        <div className={`relative ${shell.wide} pt-10 pb-12 sm:pt-12 sm:pb-14`}>
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-800/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300 ring-1 ring-indigo-500/30 backdrop-blur-sm role-heading-enter">
            <RiStore2Line size={ICON.xs} />
            Seller Dashboard
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="role-heading-enter">
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {S.dashboardTitle}
              </h1>
              <p className="mt-1.5 text-indigo-300/80">{S.dashboardSubtitle}</p>
              {user?.name && (
                <p className="mt-1 text-sm text-indigo-400/70">
                  Welcome back, <span className="font-semibold text-indigo-200">{user.name}</span>
                  {user.city ? ` · ${user.city}` : ""}
                </p>
              )}
            </div>

            <Button
              id="seller-new-listing-btn"
              color="primary"
              radius="lg"
              size="md"
              startContent={<RiAddLine size={ICON.md} />}
              onPress={() => router.push(ROUTES.post)}
              className="w-full shrink-0 bg-gradient-to-r from-indigo-400 to-violet-500 font-bold shadow-lg shadow-indigo-600/30 sm:w-auto"
            >
              {S.quickPostCta}
            </Button>
          </div>

          {/* ── Stats strip ── */}
          {!loading && (
            <div className="mt-8 grid grid-cols-3 gap-3 banner-slide-left">
              {/* Total */}
              <div className="flex flex-col gap-0.5 rounded-2xl border border-indigo-500/30 bg-indigo-800/40 px-4 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-indigo-400">
                  <RiLineChartLine size={ICON.xs} />
                  {S.statsTotal}
                </div>
                <p className="font-display text-2xl font-bold text-white">{listings.length}</p>
              </div>
              {/* Active */}
              <div className="flex flex-col gap-0.5 rounded-2xl border border-emerald-500/30 bg-emerald-900/30 px-4 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {S.statsActive}
                </div>
                <p className="font-display text-2xl font-bold text-white">{activeCount}</p>
              </div>
              {/* Sold */}
              <div className="flex flex-col gap-0.5 rounded-2xl border border-violet-500/30 bg-violet-900/30 px-4 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-violet-400">
                  <RiCheckboxCircleLine size={ICON.xs} />
                  {S.statsSold}
                </div>
                <p className="font-display text-2xl font-bold text-white">{soldCount}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Quick-post CTA card ── */}
      <div className={`${shell.wide} pt-8`}>
        <div className="relative overflow-hidden rounded-2xl border border-indigo-200/60 bg-white/80 p-5 shadow-vipani backdrop-blur-sm sm:p-6 listing-card-enter">
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-indigo-100/60 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md shadow-indigo-300/40">
                <RiAddLine size={ICON.lg} className="text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-default-900">{S.quickPostTitle}</p>
                <p className="mt-0.5 text-sm text-default-500">{S.quickPostSubtitle}</p>
              </div>
            </div>
            <Button
              id="seller-post-cta-btn"
              color="primary"
              radius="lg"
              size="sm"
              variant="flat"
              onPress={() => router.push(ROUTES.post)}
              className="shrink-0 font-semibold"
            >
              {S.quickPostCta}
            </Button>
          </div>
        </div>
      </div>

      {/* ── Listings grid ── */}
      <div className={`${shell.wide} ${section.main}`}>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-default-900 sm:text-2xl">
              {S.listingsHeading}
            </h2>
            {!loading && (
              <p className="mt-0.5 text-sm text-default-500">
                {listings.length} listing{listings.length !== 1 ? "s" : ""} total
              </p>
            )}
          </div>
        </div>

        {loading ? (
          /* Skeleton shimmer */
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-default-200/80 bg-white shadow-vipani">
                <div className="skeleton-shimmer aspect-[4/3] w-full" />
                <div className="space-y-2 p-3">
                  <div className="skeleton-shimmer h-4 w-3/4 rounded-lg" />
                  <div className="skeleton-shimmer h-4 w-1/2 rounded-lg" />
                  <div className="skeleton-shimmer h-3 w-2/3 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
            {listings.map((l, i) => (
              <div
                key={l.id}
                className="listing-card-enter relative flex flex-col gap-2"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                <ListingCard listing={l} />
                {l.status === "active" ? (
                  <Button
                    size="sm"
                    radius="lg"
                    variant="flat"
                    color="success"
                    onPress={() => markSold(l.id)}
                    className="w-full text-xs font-semibold"
                  >
                    {STRINGS.myListings.markSold}
                  </Button>
                ) : null}
                {l.status === "sold" ? (
                  <Chip
                    size="sm"
                    color="success"
                    className="absolute left-3 top-3 font-semibold shadow-sm"
                  >
                    {STRINGS.myListings.sold}
                  </Chip>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
