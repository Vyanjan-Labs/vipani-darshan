"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Card,
  CardBody,
  Input,
  Select,
  SelectItem,
  Textarea,
  Button,
  Divider,
} from "@heroui/react";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { shell, section } from "@/design/layout";

const S = STRINGS.sellerSetup;

// Next.js needs dynamic import for react-leaflet components
// since it requires window element on mount
const LocationPicker = dynamic(() => import("@/components/LocationPicker"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[300px] w-full items-center justify-center rounded-xl bg-default-100 text-default-400">
      Loading map...
    </div>
  ),
});

export default function SellerSetupPage() {
  const router = useRouter();
  const { setRole, setSellerProfile } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    address: "",
    sex: "",
    dob: "",
  });
  
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const setField = (key: keyof typeof form, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async () => {
    // Basic validation
    if (!form.name || !form.address || !form.sex || !form.dob || !location) {
      setError(S.errorIncomplete);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));

      // Save to Zustand/localStorage
      setSellerProfile({
        name: form.name,
        address: form.address,
        sex: form.sex,
        dob: form.dob,
        location,
      });

      // Officially set them as a seller
      setRole("seller");

      // Redirect to dashboard
      router.push(ROUTES.seller);
    } catch (e) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12" style={{ background: "var(--vipani-page)" }}>
      <AppNavbar />
      <div className={`${shell.narrow} ${section.page}`}>
        <header className="mb-8 role-heading-enter">
          <h1 className="font-display text-3xl font-bold tracking-tight text-default-900">
            {S.title}
          </h1>
          <p className="mt-1 text-default-600">
            {S.subtitle}
          </p>
        </header>

        <Card className="rounded-2xl border border-default-200/80 bg-white/95 shadow-vipani-lg banner-slide-left">
          <CardBody className="flex flex-col gap-5 px-6 py-8">
            {error && (
              <div className="rounded-lg bg-danger-50 p-3 text-sm text-danger-600">
                {error}
              </div>
            )}

            <Input
              label={S.nameLabel}
              placeholder={S.namePlaceholder}
              value={form.name}
              onValueChange={(val) => setField("name", val)}
              variant="bordered"
              radius="lg"
              isRequired
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Select
                label={S.sexLabel}
                placeholder={S.sexPlaceholder}
                selectedKeys={form.sex ? new Set([form.sex]) : new Set()}
                onSelectionChange={(keys) => setField("sex", Array.from(keys)[0] as string ?? "")}
                variant="bordered"
                radius="lg"
                isRequired
              >
                <SelectItem key="Male">{S.sexOptions.male}</SelectItem>
                <SelectItem key="Female">{S.sexOptions.female}</SelectItem>
                <SelectItem key="Other">{S.sexOptions.other}</SelectItem>
              </Select>

              <Input
                type="date"
                label={S.dobLabel}
                value={form.dob}
                onValueChange={(val) => setField("dob", val)}
                variant="bordered"
                radius="lg"
                isRequired
              />
            </div>

            <Textarea
              label={S.addressLabel}
              placeholder={S.addressPlaceholder}
              value={form.address}
              onValueChange={(val) => setField("address", val)}
              variant="bordered"
              radius="lg"
              minRows={2}
              isRequired
            />

            <Divider className="my-1" />

            {/* Map Section */}
            <div className="flex flex-col gap-2">
              <div>
                <span className="font-semibold text-sm text-default-800 flex after:content-['*'] after:text-danger after:ml-0.5">{S.mapLabel}</span>
                <p className="text-xs text-default-500 mb-2">{S.mapHint}</p>
              </div>
              <LocationPicker 
                position={location} 
                onChange={(pos) => setLocation(pos)} 
              />
              {location && (
                <div className="text-xs text-success-600 font-medium">
                  ✓ Location selected (Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)})
                </div>
              )}
            </div>

            <Button
              color="primary"
              radius="lg"
              size="lg"
              isLoading={loading}
              onPress={handleSubmit}
              className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-violet-600 font-bold tracking-wide shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
            >
              {loading ? S.submitLoading : S.submit}
            </Button>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
