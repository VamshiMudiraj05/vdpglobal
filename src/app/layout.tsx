import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PageLoader } from "@/components/PageLoader";
import { ScrollProgress } from "@/components/ScrollProgress";

const neueMontreal = localFont({
  src: [
    { path: "./fonts/pp-neue-montreal-100.woff2", weight: "100", style: "normal" },
    { path: "./fonts/pp-neue-montreal-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/pp-neue-montreal-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/pp-neue-montreal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/pp-neue-montreal-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/pp-neue-montreal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [{ path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — International Courier & Domestic Dispatch from Hyderabad`,
    template: `%s — ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "international courier Hyderabad",
    "VDP Global Logistics",
    "domestic courier Hyderabad",
    "doorstep pickup Hyderabad",
    "send medicines abroad from Hyderabad",
    "send pickles abroad from Hyderabad",
    "international parcel service Sanath Nagar Erragadda",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — International Courier & Domestic Dispatch from Hyderabad`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: "+917995707796",
  email: SITE_CONFIG.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sanath Nagar, Erragadda",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500070",
    addressCountry: "IN",
  },
  areaServed: ["Hyderabad", "India", "Worldwide"],
  sameAs: SITE_CONFIG.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${neueMontreal.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black selection:bg-black selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to content
        </a>
        <PageLoader />
        <ScrollProgress />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
