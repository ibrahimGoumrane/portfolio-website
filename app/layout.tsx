import type React from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { seo } from "@/lib/content";
import { SITE_URL } from "@/lib/routes";
import "./globals.css";

// Instrument Serif for headlines, Inter Tight for text, JetBrains Mono
// for the search box, scores and small labels.
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Site-wide defaults only; each page sets its own title, description,
// canonical URL and language alternates (see lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.homeTitle.en, template: "%s | Ibrahim Goumrane" },
  description: seo.homeDescription.en,
  authors: [{ name: "Ibrahim Goumrane", url: SITE_URL }],
  creator: "Ibrahim Goumrane",
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/logo.png" }],
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // No maximum-scale / user-scalable — pinch zoom stays available.
  themeColor: "#f3f3ef",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${interTight.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
