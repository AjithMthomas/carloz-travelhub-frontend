import type { Metadata, Viewport } from "next";
import { Anek_Malayalam, Caveat, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import "./sections.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const anek = Anek_Malayalam({ subsets: ["latin", "malayalam"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CARLOZ Travel Hub: Kerala tours, stays and vehicles with our own drivers",
    template: "%s | CARLOZ Travel Hub",
  },
  description:
    "Tour packages, partner stays and vehicles with our own drivers in all 14 districts of Kerala, planned by a Wayanad team on WhatsApp.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "CARLOZ Travel Hub",
    title: "Kerala tours across all 14 districts",
    description: "Houseboats, tea country, Theyyam nights and ghat roads, planned and driven by one Kerala team.",
    images: ["/og.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f3f4ee",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${hanken.variable} ${caveat.variable}`} suppressHydrationWarning>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
