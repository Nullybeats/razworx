import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { areas, faqs, geo, services, site, siteUrl, tampaBayCities } from "@/lib/site";
import { Analytics } from "@/components/site/analytics";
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

const title = "Parking Lot Striping & Sealcoating in Tampa Bay, FL | Razworx Striping";
const description =
  "Razworx Striping: commercial parking lot striping, sealcoating & ADA compliance. Based in St. Petersburg, serving Tampa Bay and all of Florida. Subcontractor for GCs, paving contractors & property managers. Night/weekend crews. Written quote in 24 hours. Call 727-403-0968.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Razworx Striping — Parking Lot Striping & Sealcoating, Tampa Bay & All of Florida",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Razworx Striping — parking lot striping and sealcoating, all of Florida" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true, email: true, address: true },
  other: {
    "geo.region": "US-FL",
    "geo.placename": "St. Petersburg, Florida",
    "geo.position": `${geo.lat};${geo.lng}`,
    ICBM: `${geo.lat}, ${geo.lng}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#151515",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const businessId = `${siteUrl}/#business`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": businessId,
      name: site.name,
      alternateName: ["Razworx", "Tampa Bay Striping"],
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      image: `${siteUrl}/og.jpg`,
      description:
        "Commercial parking lot striping and sealcoating subcontractor based in St. Petersburg, Florida, serving Tampa Bay and all of Florida. Works under licensed general and paving contractors and directly with property managers. Night and weekend crews, written line-item quotes within 24 hours, $5 million insurance policy.",
      slogan: "Parking lot striping & sealcoating. All of Florida.",
      founder: { "@type": "Person", name: site.owner, jobTitle: "Owner / Operator" },
      telephone: site.phoneE164,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "St. Petersburg",
        addressRegion: "FL",
        addressCountry: "US",
      },
      geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
      areaServed: [
        { "@type": "State", name: "Florida" },
        ...tampaBayCities.map((c) => ({ "@type": "City", name: `${c}, FL` })),
        ...areas.map((a) => ({ "@type": "AdministrativeArea", name: `${a}, Florida` })),
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "estimates and bid invitations",
        telephone: site.phoneE164,
        email: site.email,
        areaServed: "US-FL",
        availableLanguage: "English",
      },
      knowsAbout: [
        "Parking lot striping",
        "Pavement marking",
        "Sealcoating",
        "ADA parking compliance",
        "Fire lane striping",
        "Warehouse floor striping",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Striping & sealcoating services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.body,
            provider: { "@id": businessId },
            areaServed: { "@type": "State", name: "Florida" },
          },
        })),
      },
      makesOffer: {
        "@type": "Offer",
        name: "Free lot audit and written quote",
        description:
          "Free on-site lot audit, ADA and fire-lane compliance check, and a written line-item quote within 24 hours.",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      publisher: { "@id": businessId },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": businessId },
      primaryImageOfPage: `${siteUrl}/og.jpg`,
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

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
        <Analytics />
      </body>
    </html>
  );
}
