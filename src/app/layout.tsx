import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BUSINESS, SITE_URL, withBasePath } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#143452",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Jim's Plumbing & Irrigation | Plumber & Sprinkler Repair in Orlando, FL",
    template: "%s | Jim's Plumbing & Irrigation",
  },
  description:
    "Need a local plumber or irrigation repair in Orlando, FL 32807? Contact Jim's Plumbing & Irrigation for drain cleaning, leak repair, and sprinkler service. Call (407) 679-4173.",
  applicationName: BUSINESS.name,
  icons: {
    icon: withBasePath("/favicon.svg"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: BUSINESS.name,
    title: "Jim's Plumbing & Irrigation | Plumber & Sprinkler Repair in Orlando, FL",
    description:
      "Need a local plumber or irrigation repair in Orlando, FL 32807? Contact Jim's Plumbing & Irrigation for drain cleaning, leak repair, and sprinkler service. Call (407) 679-4173.",
    images: [
      {
        url: `${SITE_URL}/images/og-preview.webp`,
        width: 1280,
        height: 720,
        alt: "Orlando home lawn and plumbing tools for Jim's Plumbing & Irrigation demonstration site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jim's Plumbing & Irrigation | Plumber & Sprinkler Repair in Orlando, FL",
    description:
      "Need a local plumber or irrigation repair in Orlando, FL 32807? Call (407) 679-4173.",
    images: [`${SITE_URL}/images/og-preview.webp`],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white pb-24 text-ink md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
