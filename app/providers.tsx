"use client";

import { HeroUIProvider } from "@heroui/react";
import { AuthHydrate } from "@/components/auth/AuthHydrate";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <AuthHydrate />
      {children}
    </HeroUIProvider>
  );
}
