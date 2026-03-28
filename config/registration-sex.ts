import { STRINGS } from "@/config/strings";

/** Values must match backend `SellerSex` literal. */
export const REGISTRATION_SEX = [
  { value: "male" as const, label: STRINGS.login.sexMale },
  { value: "female" as const, label: STRINGS.login.sexFemale },
  { value: "other" as const, label: STRINGS.login.sexOther },
  { value: "prefer_not_to_say" as const, label: STRINGS.login.sexPreferNot },
];
