"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardBody,
  CardHeader,
  Input,
  Textarea,
  Button,
  Select,
  SelectItem,
  Divider,
} from "@heroui/react";
import { createListing, uploadListingImages, getCategories } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { LISTING_FILTER_CITIES } from "@/config/cities";
import { LIMITS } from "@/config/constants";
import { shell, section } from "@/design/layout";
import { RiCloseLine, RiUploadCloudLine } from "@remixicon/react";
import { ICON } from "@/design/icon-sizes";

export default function PostPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [categories, setCategories] = useState<string[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    original_price: "",
    city: "",
    locality: "",
    contact_number: "",
  });

  useEffect(() => {
    if (!user) router.push(ROUTES.login);
    getCategories().then((r) => setCategories(r.data.categories));
  }, [user, router]);

  const setField = (key: keyof typeof form, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, LIMITS.MAX_LISTING_IMAGES);
    setImages(files);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const removeImage = (i: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== i));
    setPreviews((prev) => prev.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.category || !form.city || !form.contact_number) {
      setError(STRINGS.post.errorRequired);
      return;
    }
    if (form.contact_number.length !== LIMITS.PHONE_DIGITS) {
      setError(STRINGS.post.errorContact);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await createListing({
        ...form,
        price: form.price ? parseFloat(form.price) : undefined,
        original_price: form.original_price ? parseFloat(form.original_price) : undefined,
      });
      if (images.length > 0) await uploadListingImages(res.data.id, images);
      router.push(ROUTES.listing(res.data.id));
    } catch {
      setError(STRINGS.post.errorPost);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AppNavbar />
      <div className={`${shell.narrow} ${section.page}`}>
        <header className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-default-900">{STRINGS.post.title}</h1>
          <p className="mt-1 text-default-600">{STRINGS.post.subtitle}</p>
        </header>

        <Card className="rounded-2xl border border-default-200/80 bg-white/95 shadow-vipani-lg">
          <CardHeader className="flex flex-col items-start gap-1 px-6 pb-0 pt-6">
            <p className="text-sm font-medium text-default-700">{STRINGS.post.cardTitle}</p>
            <p className="text-sm text-default-500">{STRINGS.post.cardSubtitle}</p>
          </CardHeader>
          <Divider className="mt-4" />
          <CardBody className="flex flex-col gap-4 px-6 py-6">
            {error ? <p className="text-sm text-danger">{error}</p> : null}

            <Input
              label={STRINGS.post.titleLabel}
              placeholder={STRINGS.post.titlePlaceholder}
              value={form.title}
              onValueChange={(v) => setField("title", v)}
              variant="bordered"
              radius="lg"
              isRequired
            />

            <Select
              label={STRINGS.post.categoryLabel}
              placeholder={STRINGS.post.categoryPlaceholder}
              selectedKeys={form.category ? new Set([form.category]) : new Set()}
              onSelectionChange={(keys) => setField("category", (Array.from(keys)[0] as string) ?? "")}
              variant="bordered"
              radius="lg"
              isRequired
            >
              {categories.map((c) => (
                <SelectItem key={c}>{c}</SelectItem>
              ))}
            </Select>

            <Textarea
              label={STRINGS.post.descriptionLabel}
              placeholder={STRINGS.post.descriptionPlaceholder}
              value={form.description}
              onValueChange={(v) => setField("description", v)}
              variant="bordered"
              radius="lg"
              minRows={3}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input
                label={STRINGS.post.priceLabel}
                placeholder={STRINGS.post.pricePlaceholder}
                type="number"
                value={form.price}
                onValueChange={(v) => setField("price", v)}
                variant="bordered"
                radius="lg"
                startContent={<span className="text-sm text-default-400">₹</span>}
              />
              <Input
                label={STRINGS.post.mrpLabel}
                placeholder={STRINGS.post.mrpPlaceholder}
                type="number"
                value={form.original_price}
                onValueChange={(v) => setField("original_price", v)}
                variant="bordered"
                radius="lg"
                startContent={<span className="text-sm text-default-400">₹</span>}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                label={STRINGS.post.cityLabel}
                placeholder={STRINGS.post.cityPlaceholder}
                selectedKeys={form.city ? new Set([form.city]) : new Set()}
                onSelectionChange={(keys) => setField("city", (Array.from(keys)[0] as string) ?? "")}
                variant="bordered"
                radius="lg"
                isRequired
              >
                {LISTING_FILTER_CITIES.map((c) => (
                  <SelectItem key={c}>{c}</SelectItem>
                ))}
              </Select>
              <Input
                label={STRINGS.post.localityLabel}
                placeholder={STRINGS.post.localityPlaceholder}
                value={form.locality}
                onValueChange={(v) => setField("locality", v)}
                variant="bordered"
                radius="lg"
              />
            </div>

            <Input
              label={STRINGS.post.contactLabel}
              placeholder={STRINGS.post.contactPlaceholder}
              value={form.contact_number}
              onValueChange={(v) => setField("contact_number", v.replace(/\D/g, ""))}
              maxLength={LIMITS.PHONE_DIGITS}
              type="tel"
              variant="bordered"
              radius="lg"
              isRequired
              startContent={<span className="text-sm text-default-400">+91</span>}
            />

            <div>
              <p className="mb-2 text-sm font-medium text-default-700">{STRINGS.post.photosLabel}</p>
              {previews.length > 0 ? (
                <div className="mb-3 flex flex-wrap gap-2">
                  {previews.map((src, i) => (
                    <div key={`preview-${i}`} className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt=""
                        className="h-20 w-20 rounded-xl border border-default-200 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-default-800 text-white shadow-md"
                        aria-label={STRINGS.post.removePhotoAria}
                      >
                        <RiCloseLine size={ICON.xs} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-default-300 px-4 py-3 text-sm text-default-500 transition-colors hover:border-primary hover:text-primary">
                <RiUploadCloudLine size={ICON.md} />
                <span>{STRINGS.post.uploadCta}</span>
                <input type="file" multiple accept="image/*" onChange={handleImages} className="hidden" />
              </label>
            </div>

            <Button
              color="primary"
              radius="lg"
              isLoading={loading}
              onPress={handleSubmit}
              fullWidth
              size="lg"
              className="mt-2 font-semibold shadow-sm"
            >
              {STRINGS.post.submit}
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
