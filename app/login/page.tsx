"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardBody,
  CardHeader,
  Input,
  Textarea,
  Button,
  Checkbox,
  Select,
  SelectItem,
  Divider,
} from "@heroui/react";
import type { ConfirmationResult } from "firebase/auth";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { firebaseLogin, firebaseRegister } from "@/lib/api";
import {
  getFirebaseAuth,
  isFirebaseClientConfigured,
  toIndiaE164,
} from "@/lib/firebase-client";
import { useAuth } from "@/hooks/useAuth";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { ROUTES } from "@/config/routes";
import { STRINGS } from "@/config/strings";
import { REGISTRATION_CITIES } from "@/config/cities";
import { REGISTRATION_SEX } from "@/config/registration-sex";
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
  const [address, setAddress] = useState("");
  const [isBuyer, setIsBuyer] = useState(true);
  const [isSeller, setIsSeller] = useState(false);
  const [dob, setDob] = useState("");
  const [sex, setSex] = useState("");
  const [shopName, setShopName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);
  const confirmationRef = useRef<ConfirmationResult | null>(null);

  const handleSendOtp = async () => {
    if (!isFirebaseClientConfigured()) {
      setError(STRINGS.login.errorFirebaseConfig);
      return;
    }
    if (phone.length !== LIMITS.PHONE_DIGITS) {
      setError(STRINGS.login.errorPhone);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const auth = getFirebaseAuth();
      if (recaptchaRef.current) {
        recaptchaRef.current.clear();
        recaptchaRef.current = null;
      }
      recaptchaRef.current = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
      });
      const phoneE164 = toIndiaE164(phone);
      const cr = await signInWithPhoneNumber(auth, phoneE164, recaptchaRef.current);
      confirmationRef.current = cr;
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
    if (!confirmationRef.current) {
      setError(STRINGS.login.errorOtp);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const cred = await confirmationRef.current.confirm(otp);
      const idToken = await cred.user.getIdToken();
      const res = await firebaseLogin(idToken);
      setAuth(res.data.user, res.data.access_token);
      router.push(ROUTES.home);
    } catch (e: unknown) {
      const err = e as { response?: { status?: number } };
      if (err.response?.status === HTTP.STATUS_NOT_FOUND) setStep("register");
      else setError(STRINGS.login.errorVerifyOtp);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!isFirebaseClientConfigured()) {
      setError(STRINGS.login.errorFirebaseConfig);
      return;
    }
    if (!isBuyer && !isSeller) {
      setError(STRINGS.login.errorBuyerSellerRole);
      return;
    }
    if (!name.trim()) {
      setError(STRINGS.login.errorNameRequired);
      return;
    }
    if (isSeller) {
      if (!shopName.trim() || !dob || !sex) {
        setError(STRINGS.login.errorSellerProfile);
        return;
      }
    }
    setLoading(true);
    setError("");
    try {
      const auth = getFirebaseAuth();
      const u = auth.currentUser;
      if (!u) {
        setError(STRINGS.login.errorFirebaseSession);
        setLoading(false);
        return;
      }
      const idToken = await u.getIdToken();
      const res = await firebaseRegister({
        id_token: idToken,
        name: name.trim(),
        phone,
        is_buyer: isBuyer,
        is_seller: isSeller,
        ...(isSeller
          ? {
              shop_name: shopName.trim(),
              date_of_birth: dob,
              sex: sex as "male" | "female" | "other" | "prefer_not_to_say",
              ...(city ? { city } : {}),
              ...(address.trim() ? { address: address.trim() } : {}),
            }
          : {}),
      });
      setAuth(res.data.user, res.data.access_token);
      router.push(ROUTES.home);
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
                <div id="recaptcha-container" />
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
                <div className="flex flex-col gap-3">
                  <Checkbox isSelected={isBuyer} onValueChange={setIsBuyer}>
                    {STRINGS.login.roleBuyer}
                  </Checkbox>
                  <Checkbox isSelected={isSeller} onValueChange={setIsSeller}>
                    {STRINGS.login.roleSeller}
                  </Checkbox>
                </div>
                {isSeller ? (
                  <>
                    <Input
                      label={STRINGS.login.shopLabel}
                      placeholder={STRINGS.login.shopPlaceholder}
                      value={shopName}
                      onValueChange={setShopName}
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
                    <Textarea
                      label={STRINGS.login.addressLabel}
                      placeholder={STRINGS.login.addressPlaceholder}
                      value={address}
                      onValueChange={setAddress}
                      variant="bordered"
                      radius="lg"
                      minRows={2}
                    />
                    <Input
                      label={STRINGS.login.dobLabel}
                      type="date"
                      value={dob}
                      onValueChange={setDob}
                      variant="bordered"
                      radius="lg"
                    />
                    <Select
                      label={STRINGS.login.sexLabel}
                      placeholder={STRINGS.login.sexLabel}
                      selectedKeys={sex ? new Set([sex]) : new Set()}
                      onSelectionChange={(keys) =>
                        setSex((Array.from(keys)[0] as string) ?? "")
                      }
                      variant="bordered"
                      radius="lg"
                    >
                      {REGISTRATION_SEX.map((s) => (
                        <SelectItem key={s.value}>{s.label}</SelectItem>
                      ))}
                    </Select>
                  </>
                ) : null}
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
