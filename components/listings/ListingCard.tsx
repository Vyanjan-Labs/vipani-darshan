import { Card, CardBody, CardFooter, Chip, Image } from "@heroui/react";
import Link from "next/link";
import type { Listing } from "@/types";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { ASSETS } from "@/design/assets";
import { RiMapPinLine } from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const discount =
    listing.original_price && listing.price
      ? Math.round((1 - listing.price / listing.original_price) * 100)
      : null;

  const imageSrc = listing.images?.[0] ?? ASSETS.listingPlaceholder;

  return (
    <Link href={ROUTES.listing(listing.id)} className="group block outline-none">
      <Card
        isPressable
        isHoverable
        shadow="none"
        className="w-full overflow-hidden rounded-2xl border border-default-200/80 bg-white shadow-vipani transition-[box-shadow,transform] duration-vipani ease-out group-hover:-translate-y-0.5 group-hover:shadow-vipani-lg"
      >
        <CardBody className="overflow-hidden p-0">
          <div className="relative aspect-[4/3] overflow-hidden bg-default-100">
            <Image
              src={imageSrc}
              alt={listing.title}
              className="h-full w-full object-cover transition-transform duration-vipani ease-out group-hover:scale-[1.03]"
              removeWrapper
            />
            {discount ? (
              <Chip
                size="sm"
                color="primary"
                className="absolute left-2 top-2 font-semibold shadow-sm"
              >
                {discount}% off
              </Chip>
            ) : null}
            <Chip
              size="sm"
              variant="flat"
              className="absolute right-2 top-2 max-w-[45%] truncate bg-white/95 font-medium text-default-700 shadow-sm backdrop-blur-sm"
            >
              {listing.category}
            </Chip>
          </div>
        </CardBody>

        <CardFooter className="flex flex-col items-start gap-1.5 px-3 pb-3 pt-2.5">
          <p className="line-clamp-2 w-full text-sm font-semibold leading-snug text-default-900">
            {listing.title}
          </p>

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            {listing.price ? (
              <>
                <span className="font-display text-lg font-bold text-primary">
                  ₹{listing.price.toLocaleString()}
                </span>
                {listing.original_price ? (
                  <span className="text-xs text-default-400 line-through">
                    ₹{listing.original_price.toLocaleString()}
                  </span>
                ) : null}
              </>
            ) : (
              <span className="text-xs text-default-400">{STRINGS.common.priceOnRequest}</span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-default-500">
            <RiMapPinLine size={ICON.xs} className="shrink-0 opacity-80" />
            <span className="truncate">
              {listing.locality ? `${listing.locality}, ` : ""}
              {listing.city}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
