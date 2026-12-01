import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { faqs, services, site } from "@/lib/site";
import { RevealObserver } from "@/components/site/reveal-observer";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const title =
  "Parking Lot Striping & Sealcoating Florida | Razworx Striping — Subcontractor for GCs & Property Managers";
const description =
  "Razworx Striping: commercial parking lot striping, new layout, sealcoating & ADA compliance — based in St. Petersburg, serving all of Florida. Specialist subcontractor for licensed GCs, paving contractors & property managers. Night/weekend work. Quote in 24 hours.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the production domain so canonical and
  // social-image URLs resolve absolutely.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Razworx Striping — Parking Lot Striping & Sealcoating, All of Florida",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Freshly striped commercial parking lot seen from above" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true, email: true, address: true },
  other: { "geo.region": "US-FL", "geo.placename": "St. Petersburg" },
};

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    founder: { "@type": "Person", name: site.owner },
    telephone: site.phoneE164,
    email: site.email,
    description:
      "Commercial parking lot striping and sealcoating subcontractor based in St. Petersburg, serving all of Florida.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "St. Petersburg",
      addressRegion: "FL",
      addressCountry: "US",
    },
    areaServed: { "@type": "State", name: "Florida" },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.body },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/images/aerial-lot-island-1024.webp"
          imageSrcSet="/images/aerial-lot-island-640.webp 640w, /images/aerial-lot-island-1024.webp 1024w, /images/aerial-lot-island-1600.webp 1600w, /images/aerial-lot-island-2048.webp 2048w"
          imageSizes="(min-width: 1024px) 64vw, 100vw"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 bg-traffic px-4 py-3 font-bold text-asphalt focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
