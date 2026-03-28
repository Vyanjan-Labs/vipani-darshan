"use client";

import { useEffect, useState } from "react";
import { Input, Select, SelectItem } from "@heroui/react";
import { getListings, getCategories } from "@/lib/api";
import type { Listing } from "@/types";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ListingCard } from "@/components/listings/ListingCard";
import { STRINGS } from "@/config/strings";
import { LISTING_FILTER_CITIES } from "@/config/cities";
import { TIMING } from "@/config/constants";
import { shell, section, HOME_SEARCH_INPUT_WIDTH } from "@/design/layout";
import {
  RiEqualizerLine,
  RiSearchLine,
  RiSparklingLine,
} from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";
import { DUMMY_LISTINGS } from "@/lib/dummy-data";

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await getListings({ search, city, category });
      // Fall back to dummy data when the backend returns nothing
      const data: Listing[] = res.data ?? [];
      setListings(data.length > 0 ? data : DUMMY_LISTINGS);
    } catch {
      // API unreachable — show dummy data so the page is never blank
      setListings(DUMMY_LISTINGS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data.categories))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const delay = setTimeout(fetchListings, TIMING.LISTING_SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(delay);
  }, [search, city, category]);

  return (
    <div className="min-h-screen">
      <AppNavbar />

      <section className="relative overflow-hidden border-b border-default-200/70">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary-100/90 via-default-50/50 to-white"
          aria-hidden
        />
        <div className={`relative ${shell.wide} ${section.hero}`}>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-700 shadow-sm ring-1 ring-primary/15 backdrop-blur-sm">
            <RiSparklingLine size={ICON.sm} className="text-primary" />
            {STRINGS.home.badge}
          </div>
          <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-default-900 sm:text-5xl sm:leading-[1.1]">
            {STRINGS.home.headline}{" "}
            <span className="bg-gradient-to-r from-primary to-primary-600 bg-clip-text text-transparent">
              {STRINGS.home.headlineAccent}
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-default-600 sm:text-lg">
            {STRINGS.home.subhead}
          </p>

          <div className="mt-8 rounded-2xl border border-default-200/80 bg-white/90 p-4 shadow-vipani-lg backdrop-blur-sm sm:p-5">
            <p className="mb-3 text-sm font-medium text-default-700">{STRINGS.home.searchLabel}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
              <Input
                aria-label={STRINGS.home.searchPlaceholder}
                placeholder={STRINGS.home.searchPlaceholder}
                value={search}
                onValueChange={setSearch}
                startContent={<RiSearchLine size={ICON.md} className="text-default-400" />}
                variant="bordered"
                radius="lg"
                size="md"
                classNames={{ base: `flex-1 ${HOME_SEARCH_INPUT_WIDTH}` }}
              />
              <Select
                aria-label={STRINGS.home.cityPlaceholder}
                placeholder={STRINGS.home.cityPlaceholder}
                selectedKeys={city ? new Set([city]) : new Set()}
                onSelectionChange={(keys) => setCity((Array.from(keys)[0] as string) ?? "")}
                variant="bordered"
                radius="lg"
                size="md"
                className="w-full sm:w-40"
              >
                {LISTING_FILTER_CITIES.map((c) => (
                  <SelectItem key={c}>{c}</SelectItem>
                ))}
              </Select>
              <Select
                aria-label={STRINGS.home.categoryPlaceholder}
                placeholder={STRINGS.home.categoryPlaceholder}
                selectedKeys={category ? new Set([category]) : new Set()}
                onSelectionChange={(keys) => setCategory((Array.from(keys)[0] as string) ?? "")}
                variant="bordered"
                radius="lg"
                size="md"
                className="w-full sm:w-44"
              >
                {categories.map((c) => (
                  <SelectItem key={c}>{c}</SelectItem>
                ))}
              </Select>
            </div>
          </div>
        </div>
      </section>

      <div className={`${shell.wide} ${section.main}`}>
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-default-900 sm:text-2xl">
              {STRINGS.home.sectionTitle}
            </h2>
            <p className="text-sm text-default-500">{STRINGS.home.sectionSubtitle}</p>
          </div>
          {!loading ? (
            <p className="text-sm font-medium text-default-400">
              {listings.length}{" "}
              {listings.length === 1 ? STRINGS.home.resultsOne : STRINGS.home.resultsMany}
            </p>
          ) : null}
        </div>

        {loading ? (
          /* Skeleton shimmer grid */
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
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
        ) : listings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-default-300 bg-white/60 px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-default-100 text-default-400">
              <RiEqualizerLine size={ICON.hero} />
            </div>
            <p className="font-display text-lg font-semibold text-default-700">{STRINGS.home.emptyTitle}</p>
            <p className="mt-1 text-sm text-default-500">{STRINGS.home.emptyHint}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {listings.map((l) => (
              <div key={l.id} className="listing-card-enter">
                <ListingCard listing={l} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
