/** Firebase client (browser) — Phone Auth SMS is sent by Firebase. */
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";

function firebaseConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
  };
}

export function isFirebaseClientConfigured(): boolean {
  const c = firebaseConfig();
  return Boolean(c.apiKey && c.authDomain && c.projectId && c.appId);
}

export function getFirebaseApp(): FirebaseApp {
  if (!isFirebaseClientConfigured()) {
    throw new Error("Set NEXT_PUBLIC_FIREBASE_* in .env.local (Firebase project settings).");
  }
  const c = firebaseConfig();
  if (!getApps().length) {
    return initializeApp(c);
  }
  return getApps()[0]!;
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

/** E.164 for India: 10 digits without country code → +91… */
export function toIndiaE164(digits10: string): string {
  const d = digits10.replace(/\D/g, "");
  if (d.length !== 10) {
    throw new Error("Enter a 10-digit mobile number");
  }
  return `+91${d}`;
}
