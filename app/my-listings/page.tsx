"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Chip, Spinner } from "@heroui/react";
import { getMyListings, updateListing } from "@/lib/api";
import type { Listing } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ListingCard } from "@/components/listings/ListingCard";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { shell, section } from "@/design/layout";
import { RiAddLine, RiLayoutGridLine } from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

export default function MyListingsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return router.push(ROUTES.login);
    getMyListings()
      .then((r) => setListings(r.data))
      .finally(() => setLoading(false));
  }, [user, router]);

  const markSold = async (id: number) => {
    await updateListing(id, { status: "sold" });
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: "sold" } : l)));
  };

  return (
    <div className="min-h-screen pb-12">
      <AppNavbar />
      <div className={`${shell.wide} ${section.page}`}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-default-900">{STRINGS.myListings.title}</h1>
            <p className="mt-1 text-default-600">
              {user?.name}
              {user?.city ? ` · ${user.city}` : ""}
            </p>
          </div>
          <Button
            color="primary"
            radius="lg"
            startContent={<RiAddLine size={ICON.md} />}
            onPress={() => router.push(ROUTES.post)}
            className="w-full font-semibold shadow-sm sm:w-auto"
          >
            {STRINGS.myListings.newListing}
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner color="primary" size="lg" />
          </div>
        ) : listings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-default-300 bg-white/70 px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary">
              <RiLayoutGridLine size={ICON.hero} />
            </div>
            <p className="font-display text-lg font-semibold text-default-800">{STRINGS.myListings.emptyTitle}</p>
            <p className="mt-1 text-sm text-default-500">{STRINGS.myListings.emptySubtitle}</p>
            <Button
              color="primary"
              radius="lg"
              className="mt-6 font-semibold shadow-sm"
              onPress={() => router.push(ROUTES.post)}
            >
              {STRINGS.myListings.postCta}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {listings.map((l) => (
              <div key={l.id} className="relative flex flex-col gap-2">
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
                  <Chip size="sm" color="success" className="absolute left-3 top-3 font-semibold shadow-sm">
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
