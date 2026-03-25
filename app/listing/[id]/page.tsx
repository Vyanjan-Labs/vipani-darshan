"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Chip, Card, CardBody, Divider, Image, Spinner } from "@heroui/react";
import { getListing, deleteListing } from "@/lib/api";
import type { Listing } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { buildWhatsappListingMessage } from "@/config/whatsapp";
import { shell, section, LISTING_DETAIL_IMAGE_WRAP } from "@/design/layout";
import {
  RiArrowLeftLine,
  RiDeleteBinLine,
  RiMapPinLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

export default function ListingPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [listing, setListing] = useState<Listing | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getListing(Number(id))
      .then((r) => setListing(r.data))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm(STRINGS.listing.deleteConfirm)) return;
    await deleteListing(Number(id));
    router.push(ROUTES.myListings);
  };

  const discount =
    listing?.original_price && listing?.price
      ? Math.round((1 - listing.price / listing.original_price) * 100)
      : null;

  if (loading) {
    return (
      <div className="min-h-screen">
        <AppNavbar />
        <div className="flex justify-center py-28">
          <Spinner color="primary" size="lg" />
        </div>
      </div>
    );
  }

  if (!listing) return null;

  const waHref = `https://wa.me/91${listing.contact_number}?text=${encodeURIComponent(
    buildWhatsappListingMessage(listing.title)
  )}`;

  return (
    <div className="min-h-screen pb-10">
      <AppNavbar />
      <div className={`${shell.article} ${section.page}`}>
        <Button
          variant="light"
          size="sm"
          radius="lg"
          startContent={<RiArrowLeftLine size={ICON.md} />}
          onPress={() => router.back()}
          className="mb-5 text-default-600"
        >
          {STRINGS.listing.back}
        </Button>

        <Card className="overflow-hidden rounded-2xl border border-default-200/80 bg-white shadow-vipani-lg">
          <CardBody className="p-0">
            {listing.images.length > 0 ? (
              <div>
                <div className={LISTING_DETAIL_IMAGE_WRAP}>
                  <Image
                    src={listing.images[imgIdx]}
                    alt={listing.title}
                    className="h-full w-full object-cover"
                    removeWrapper
                  />
                </div>
                {listing.images.length > 1 ? (
                  <div className="flex gap-2 border-t border-default-100 bg-default-50/80 p-3">
                    {listing.images.map((img, i) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        className={`overflow-hidden rounded-xl border-2 transition-colors ${
                          i === imgIdx
                            ? "border-primary ring-2 ring-primary/20"
                            : "border-transparent opacity-80 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt="" className="h-14 w-14 object-cover sm:h-16 sm:w-16" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-default-100 to-default-50 text-default-400">
                {STRINGS.listing.noPhotos}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Chip size="sm" color="primary" variant="flat" className="font-medium">
                  {listing.category}
                </Chip>
                {discount ? (
                  <Chip size="sm" color="primary" className="font-semibold">
                    {discount}% off
                  </Chip>
                ) : null}
              </div>

              <h1 className="font-display text-2xl font-bold tracking-tight text-default-900 sm:text-3xl">
                {listing.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                {listing.price ? (
                  <>
                    <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                      ₹{listing.price.toLocaleString()}
                    </span>
                    {listing.original_price ? (
                      <span className="text-lg text-default-400 line-through">
                        ₹{listing.original_price.toLocaleString()}
                      </span>
                    ) : null}
                  </>
                ) : (
                  <span className="text-default-500">{STRINGS.listing.priceNotListed}</span>
                )}
              </div>

              {listing.description ? (
                <p className="mt-5 text-sm leading-relaxed text-default-600 sm:text-base">{listing.description}</p>
              ) : null}

              <div className="mt-5 flex items-center gap-2 text-sm text-default-500">
                <RiMapPinLine size={ICON.md} className="shrink-0 text-default-400" />
                <span>
                  {listing.locality ? `${listing.locality}, ` : ""}
                  {listing.city}
                </span>
              </div>

              <Divider className="my-6" />

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  as="a"
                  href={`tel:${listing.contact_number}`}
                  variant="bordered"
                  radius="lg"
                  startContent={<RiPhoneLine size={ICON.md} />}
                  fullWidth
                  className="font-semibold"
                >
                  {STRINGS.listing.callSeller}
                </Button>
                <Button
                  as="a"
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="success"
                  radius="lg"
                  startContent={<RiWhatsappLine size={ICON.md} />}
                  fullWidth
                  className="font-semibold text-white"
                >
                  {STRINGS.listing.whatsapp}
                </Button>
              </div>

              {user && user.id === listing.user_id ? (
                <Button
                  variant="light"
                  color="danger"
                  radius="lg"
                  startContent={<RiDeleteBinLine size={ICON.md} />}
                  onPress={handleDelete}
                  fullWidth
                  className="mt-4"
                >
                  {STRINGS.listing.deleteListing}
                </Button>
              ) : null}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
