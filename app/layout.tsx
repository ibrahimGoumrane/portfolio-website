import type React from "react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { seo } from "@/lib/content";
import { SITE_URL } from "@/lib/routes";
import "./globals.css";

// IBM Plex Sans for text, Plex Mono for small technical labels.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-plex-mono",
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
  themeColor: "#fafaf9",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
