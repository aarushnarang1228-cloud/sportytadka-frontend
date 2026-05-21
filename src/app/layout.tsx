import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/layout";
import "@/styles/globals.css";

// DM Sans loaded via CSS @import in globals.css for Vercel.
// Falls back to system-ui locally if Google Fonts isn't reachable.

export const metadata: Metadata = {
  title: {
    default: "SportyTadka — AI-Powered Live Scores & Sports Stories",
    template: "%s | SportyTadka",
  },
  description:
    "Live scores, AI-powered summaries, and stories across Cricket, Football, Tennis, F1, and NBA. Your multi-sport companion.",
  keywords: [
    "live scores",
    "cricket",
    "football",
    "tennis",
    "F1",
    "NBA",
    "AI summaries",
    "match highlights",
    "Premier League",
    "IPL",
    "sports news",
  ],
  authors: [{ name: "SportyTadka" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SportyTadka",
    title: "SportyTadka — AI-Powered Cricket Stories",
    description:
      "AI-powered cricket match summaries, live scores, and engaging stories.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SportyTadka",
    description: "AI-powered cricket stories & live scores",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sportytadka.com"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

import { SportSelector } from "@/components/layout/SportSelector";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-body flex min-h-screen flex-col">
        <Header />
        <SportSelector />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
