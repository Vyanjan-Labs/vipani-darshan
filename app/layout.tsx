import type { Metadata } from "next";
import { Sora, Noto_Sans } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";
import { STRINGS } from "@/config/strings";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700"],
});

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-noto",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: STRINGS.meta.title,
  description: STRINGS.meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${sora.variable} ${notoSans.variable} bg-vipani-page font-sans text-default-900 min-h-screen`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
