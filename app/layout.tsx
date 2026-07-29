import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AFD MILANO | Élégance Italienne",
    template: "%s | AFD MILANO",
  },
  description:
    "AFD MILANO — Marque de vêtements inspirée du style milanais. Qualité premium, design intemporel, élégance accessible.",
  keywords: [
    "mode homme",
    "mode femme",
    "vêtements italiens",
    "milano style",
    "AFD MILANO",
    "boutique en ligne",
  ],
  authors: [{ name: "AFD MILANO" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://afd-milano.com",
    siteName: "AFD MILANO",
    title: "AFD MILANO | Élégance Italienne",
    description:
      "Marque de vêtements inspirée du style milanais. Qualité premium, design intemporel.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
