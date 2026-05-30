import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/Whatsapp-Chat";
import { GoogleAnalytics } from '@next/third-parties/google';

export const metadata: Metadata = {
  metadataBase: new URL("https://renewaa.com"),
  title: {
    default: "Renewaa | Solar, Lithium & Forklift Repair Sri Lanka",
    template: "%s | Renewaa Sri Lanka",
  },
  description:
    "Top-tier solar systems, custom lithium battery packs, EV & E-bike battery repair, and industrial forklift repair in Colombo, Sri Lanka. Contact us for competitive local pricing today.",
  keywords: [
    "Lithium battery price Sri Lanka",
    "Forklift battery repair Sri Lanka",
    "E-bike battery repair Colombo",
    "EV battery replacement Sri Lanka",
    "Nissan Leaf battery upgrade",
    "Electric bike battery price Sri Lanka",
    "Industrial Lithium storage",
    "LFP battery manufacturer Sri Lanka",
    "lithium battery packs Sri Lanka",
    "custom EV battery Sri Lanka",
    "E vehicle custom battery",
    "E-bike battery supply Sri Lanka",
    "E-bike battery repair Colombo",
    "electric bike battery price Sri Lanka",
    "forklift battery repair Sri Lanka",
    "forklift battery packs",
    "solar power systems Sri Lanka",
    "on grid solar system Sri Lanka",
    "off grid solar system Sri Lanka",
    "hybrid solar battery Sri Lanka",
    "solar battery supply",
    "EV battery replacement Sri Lanka",
    "Nissan Leaf battery upgrade",
    "lithium battery price Sri Lanka",
    "LFP battery manufacturer Sri Lanka",
    "industrial lithium storage",
    "battery energy storage Sri Lanka",
    "Renewaa energy solutions",
    "lithium battery packs price in Colombo",
    "lithium battery packs price in Sri Lanka",
    "solar systems price in Colombo",
    "solar systems price in Sri Lanka",
    "forklift repair in Colombo",
    "forklift repair in Sri Lanka",
    "forklift battery packs price in Colombo",
    "EV battery price in Colombo",
    "E bike battery price in Colombo",
  ],
  verification: {
    google: "JmjXnqJKb8ouMLrS64D3YjkYR3ZtsNbKw32Nk8x7Kts",
  },
  alternates: {
    canonical: "https://renewaa.com",
  },
  openGraph: {
    title: "Renewaa | Solar, Lithium & Forklift Repair Sri Lanka",
    description:
      "Top-tier solar systems, custom lithium battery packs, EV & E-bike battery repair, and industrial forklift repair in Colombo, Sri Lanka. Contact us for competitive local pricing today.",
    url: "https://renewaa.com",
    siteName: "Renewaa",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Renewaa - Lithium Battery & Solar Power Solutions Sri Lanka",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Renewaa | Solar, Lithium & Forklift Repair Sri Lanka",
    description:
      "Top-tier solar systems, custom lithium battery packs, EV & E-bike battery repair, and industrial forklift repair in Colombo, Sri Lanka.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://renewaa.com",
        "name": "Renewaa Pvt. Ltd.",
        "url": "https://renewaa.com",
        "logo": "https://renewaa.com/renewaa-logo.webp",
        "telephone": "+94743020154",
        "email": "info@renewaa.com",
        "image": "https://renewaa.com/og-image.webp",
        "description": "Sri Lanka's leading provider of custom lithium battery packs, EV battery repair, E-bike battery services, forklift battery restoration, and solar power systems.",
        "priceRange": "$$",
        "areaServed": [
          { "@type": "Country", "name": "Sri Lanka" },
          { "@type": "City", "name": "Colombo" },
          { "@type": "City", "name": "Ja-ela" },
          { "@type": "City", "name": "Piliyandala" }
        ],
        "sameAs": [
          "https://web.facebook.com/renewaa.energy",
          "https://www.tiktok.com/@renewaa_energy",
          "https://www.instagram.com/renewaa.energy",
          "https://www.linkedin.com/company/renewaa-energy/"
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Renewaa Energy Solutions",
          "itemListElement": [
            {
              "@type": "OfferCatalog",
              "name": "Solar Power Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "On-Grid Solar Power Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Off-Grid Solar Power Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hybrid Solar Battery Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Solar Battery Supply & Installation" } }
              ]
            },
            {
              "@type": "OfferCatalog",
              "name": "EV Battery Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "E Vehicle Custom Battery Packs" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Nissan Leaf Battery Replacement" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mitsubishi Outlander Battery Repair" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "EV Battery Diagnostics & Upgrades" } }
              ]
            },
            {
              "@type": "OfferCatalog",
              "name": "E-Bike Battery Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "E-Bike Battery Supply" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "E-Bike Battery Repair & Restoration" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Long-Range E-Bike Battery Packs" } }
              ]
            },
            {
              "@type": "OfferCatalog",
              "name": "Forklift Battery Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Forklift Battery Repair" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lithium Forklift Battery Packs" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Industrial Forklift Battery Replacement" } }
              ]
            },
            {
              "@type": "OfferCatalog",
              "name": "Lithium Battery Products",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Custom Lithium Battery Packs" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "LFP Battery Storage Systems" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Industrial Battery Backup & UPS" } }
              ]
            }
          ]
        }
      },
      {
        "@type": "ProfessionalService",
        "name": "Renewaa Office",
        "parentOrganization": { "@id": "https://renewaa.com" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "L2-14, Reality Plaza, Ja-ela, Sri Lanka",
          "addressLocality": "Ja-ela",
          "addressRegion": "Western Province",
          "postalCode": "11350",
          "addressCountry": "LK"
        },
        "description": "Office for Renewaa Pvt. Ltd — Lithium battery packs, solar power, and EV battery solutions."
      },
      {
        "@type": "AutoRepair",
        "name": "Renewaa Workshop",
        "parentOrganization": { "@id": "https://renewaa.com" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "No: 39, Morenda Road, Piliyandala, Sri Lanka",
          "addressLocality": "Piliyandala",
          "addressCountry": "LK"
        },
        "description": "Specialized workshop for forklift battery repair, E-bike battery supply and repair, and EV custom battery services.",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Repair Services",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Forklift Battery Repair" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "E-Bike Battery Repair & Supply" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "EV Custom Battery Replacement" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lithium Battery Pack Assembly" } }
          ]
        }
      }
    ]
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <meta charSet="UTF-8" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <WhatsAppChat />
        <GoogleAnalytics gaId="G-KSCMFMSRR2" />
      </body>
    </html>
  );
}