"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Select,
  SelectItem,
  Divider,
} from "@heroui/react";
import { sendOtp, verifyOtp, register } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { REGISTRATION_CITIES } from "@/config/cities";
import { LIMITS, HTTP } from "@/config/constants";
type Step = "phone" | "otp" | "register";

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [shopName, setShopName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async () => {
    if (phone.length !== LIMITS.PHONE_DIGITS) {
      setError(STRINGS.login.errorPhone);
      return;
    }
    setLoading(true);
    setError("");
    try {
      await sendOtp(phone);
      setStep("otp");
    } catch {
      setError(STRINGS.login.errorSendOtp);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== LIMITS.OTP_DIGITS) {
      setError(STRINGS.login.errorOtp);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await verifyOtp(phone, otp);
      setAuth(res.data.user, res.data.access_token);
      router.push(ROUTES.roleSelect);
    } catch (e: unknown) {
      const err = e as { response?: { status?: number } };
      if (err.response?.status === HTTP.STATUS_NOT_FOUND) setStep("register");
      else setError(STRINGS.login.errorVerifyOtp);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!name || !city) {
      setError(STRINGS.login.errorNameCity);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await register({ name, phone, city, shop_name: shopName || undefined });
      setAuth(res.data.user, res.data.access_token);
      router.push(ROUTES.roleSelect);
    } catch {
      setError(STRINGS.login.errorRegister);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AppNavbar />
      <div className="flex items-center justify-center px-4 py-12 sm:py-20">
        <Card className="w-full max-w-md rounded-2xl border border-default-200/80 bg-white/95 shadow-vipani-lg backdrop-blur-sm">
          <CardHeader className="flex flex-col items-start gap-1 px-6 pb-0 pt-8">
            <h1 className="font-display text-2xl font-bold tracking-tight text-default-900">
              {step === "phone" && STRINGS.login.welcomeTitle}
              {step === "otp" && STRINGS.login.otpTitle}
              {step === "register" && STRINGS.login.registerTitle}
            </h1>
            <p className="text-sm text-default-500">
              {step === "phone" && STRINGS.login.welcomeSubtitle}
              {step === "otp" && STRINGS.login.otpSubtitle(phone)}
              {step === "register" && STRINGS.login.registerSubtitle}
            </p>
          </CardHeader>

          <Divider className="mt-5" />

          <CardBody className="flex flex-col gap-4 px-6 py-6">
            {error ? <p className="text-sm text-danger">{error}</p> : null}

            {step === "phone" && (
              <>
                <Input
                  label={STRINGS.login.phoneLabel}
                  placeholder={STRINGS.login.phonePlaceholder}
                  value={phone}
                  onValueChange={(v) => setPhone(v.replace(/\D/g, ""))}
                  maxLength={LIMITS.PHONE_DIGITS}
                  startContent={<span className="text-sm text-default-400">+91</span>}
                  variant="bordered"
                  radius="lg"
                  type="tel"
                />
                <Button
                  color="primary"
                  radius="lg"
                  isLoading={loading}
                  onPress={handleSendOtp}
                  fullWidth
                  className="font-semibold shadow-sm"
                >
                  {STRINGS.login.sendOtp}
                </Button>
              </>
            )}

            {step === "otp" && (
              <>
                <Input
                  label={STRINGS.login.otpLabel}
                  placeholder={STRINGS.login.otpPlaceholder}
                  value={otp}
                  onValueChange={(v) => setOtp(v.replace(/\D/g, ""))}
                  maxLength={LIMITS.OTP_DIGITS}
                  variant="bordered"
                  radius="lg"
                  classNames={{ input: "text-center font-mono tracking-[0.35em]" }}
                />
                <Button
                  color="primary"
                  radius="lg"
                  isLoading={loading}
                  onPress={handleVerifyOtp}
                  fullWidth
                  className="font-semibold shadow-sm"
                >
                  {STRINGS.login.verifyOtp}
                </Button>
                <Button
                  variant="light"
                  size="sm"
                  onPress={() => setStep("phone")}
                  className="text-default-500"
                >
                  {STRINGS.login.changeNumber}
                </Button>
              </>
            )}

            {step === "register" && (
              <>
                <Input
                  label={STRINGS.login.nameLabel}
                  placeholder={STRINGS.login.namePlaceholder}
                  value={name}
                  onValueChange={setName}
                  variant="bordered"
                  radius="lg"
                />
                <Select
                  label={STRINGS.login.cityLabel}
                  placeholder={STRINGS.login.cityPlaceholder}
                  selectedKeys={city ? new Set([city]) : new Set()}
                  onSelectionChange={(keys) => setCity((Array.from(keys)[0] as string) ?? "")}
                  variant="bordered"
                  radius="lg"
                >
                  {REGISTRATION_CITIES.map((c) => (
                    <SelectItem key={c}>{c}</SelectItem>
                  ))}
                </Select>
                <Input
                  label={STRINGS.login.shopLabel}
                  placeholder={STRINGS.login.shopPlaceholder}
                  value={shopName}
                  onValueChange={setShopName}
                  variant="bordered"
                  radius="lg"
                />
                <Button
                  color="primary"
                  radius="lg"
                  isLoading={loading}
                  onPress={handleRegister}
                  fullWidth
                  className="font-semibold shadow-sm"
                >
                  {STRINGS.login.createAccount}
                </Button>
              </>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
