import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileCTABar from "@/components/MobileCTABar";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { businessSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const editorial = Playfair_Display({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Drone Photography & Video in Provo, Utah | Apex Visuals LLC",
    template: "%s | Apex Visuals",
  },
  description:
    "FAA Part 107 certified drone photography and cinematic video in Provo and Utah County: real estate aerials from $175, construction progress, FPV fly-throughs, brand films and social content.",
  applicationName: site.name,
  authors: [{ name: site.founder, url: `${site.url}/about` }],
  creator: site.founder,
  publisher: site.name,
  category: "Photography",
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
  },
  /* Only needed when verifying Google Search Console or Bing Webmaster Tools with an HTML
     tag instead of DNS: set these Vercel environment variables to the tag's content value. */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#14100c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${editorial.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <GrainOverlay />
        <Nav />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 animate-[page-fade-in_0.4s_ease-out] outline-none"
        >
          {children}
        </main>
        <Footer />
        <MobileCTABar />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
