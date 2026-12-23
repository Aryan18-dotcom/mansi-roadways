import type { Metadata, Viewport } from "next";
import { Archivo_Black, Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});
const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mansi Roadways | Goods Transport in Ahmedabad Since 1989",
    template: "%s | Mansi Roadways",
  },
  description: siteConfig.description,
  keywords: [
    "goods transport in Ahmedabad",
    "transport company in Ahmedabad",
    "industrial transport Ahmedabad",
    "Ahmedabad to Vadodara goods transport",
    "Ahmedabad to Baroda truck transport",
    "Ahmedabad to Vapi goods transport",
    "transport in Narol",
    "Aslali transport company",
    "12 wheel truck transport",
    "16 wheel truck transport",
    "ODC truck transport India",
    "industrial goods transportation",
    "factory equipment transport",
    "heavy cargo transport",
    "fleet owner coordination",
    "truck booking enquiry",
  ],
  applicationName: siteConfig.name,
  verification: {
    google: "-DBKZ8rR4sxMLDMjjx3d4CiAK0-b-3X32lQrybDX-j0",
  },
  // icons: {
  //   icon: [
  //     {
  //       url: "/icon.svg",
  //       type: "image/svg+xml",
  //     },
  //     {
  //       url: "/icon.png",
  //       type: "image/png",
  //       sizes: "192x192",
  //     },
  //   ],
  //   shortcut: "/icon.svg",
  //   apple: [
  //     {
  //       url: "/icon.png",
  //       type: "image/png",
  //       sizes: "192x192",
  //     },
  //   ],
  // },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Mansi Roadways | Goods Transport in Ahmedabad",
    description: siteConfig.description,
    images: [
      {
        url: "/banner.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Mansi Roadways — safe, on-time goods transportation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mansi Roadways | Industrial Goods Transport",
    description: siteConfig.description,
    images: ["/banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    image: `${siteConfig.url}/banner.jpg`,
    foundingDate: "1989",
    description: siteConfig.description,
    telephone: siteConfig.contacts.dharmesh.phone,
    priceRange: "Contact for quote",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Vadodara" },
      { "@type": "City", name: "Vapi" },
      { "@type": "Place", name: "Narol, Ahmedabad" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contacts.dharmesh.phone,
        contactType: "transport enquiries",
      },
    ],
    knowsAbout: [
      "Goods transport in Ahmedabad",
      "Ahmedabad to Vadodara goods transport",
      "Ahmedabad to Baroda truck transport",
      "Ahmedabad to Vapi goods transport",
      "Transport enquiries from Narol",
      "Industrial goods transportation",
      "Factory equipment transportation",
      "Heavy and oversized cargo",
      "12-wheel and 16-wheel truck transport",
      "Pan-India ODC transportation",
      "Partner fleet owner coordination",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Industrial transportation services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "12-wheel and 16-wheel truck transport",
        },
        { "@type": "OfferCatalog", name: "ODC truck transportation" },
        {
          "@type": "OfferCatalog",
          name: "Industrial goods and factory equipment transport",
        },
        {
          "@type": "OfferCatalog",
          name: "Partner fleet coordination",
        },
      ],
    },
  };

  return (
    <html
      lang="en"
      className={`${display.variable} ${heading.variable} ${body.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
