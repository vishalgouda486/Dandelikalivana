import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQS, RESORT_INFO } from "@/data/resort";
import { MEDIA_ASSETS } from "@/data/assets";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070D0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(RESORT_INFO.siteUrl),
  title: {
    default:
      "Dandeli Kalivana Resort | Best Luxury Jungle Resort & Water Activities in Dandeli",
    template: "%s | Dandeli Kalivana Resort",
  },
  description:
    "Experience Dandeli Kalivana Resort—where the wild Kali River meets untamed luxury. Book luxury cottages, commando & camping tents, white-water rafting, jungle safaris, rain dance, and Malnad buffets in Dandeli, Karnataka.",
  keywords: [
    "Dandeli Kalivana Resort",
    "Dandeli resorts",
    "best resort in Dandeli",
    "Dandeli water activities",
    "Dandeli white water rafting",
    "Kali river rafting Dandeli",
    "Dandeli luxury cottages",
    "Dandeli jungle stay",
    "Dandeli camping tents",
    "Kali Tiger Reserve safari",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: RESORT_INFO.siteUrl,
    siteName: RESORT_INFO.name,
    title:
      "Dandeli Kalivana Resort | Where the Wild Kali River Meets Untamed Luxury",
    description:
      "Dark luxury jungle sanctuary in Dandeli, Karnataka. White-water rafting, kayaking, jungle safaris, luxury cottages, commando tents, swimming pool & Malnad buffet.",
    images: [
      {
        url: MEDIA_ASSETS.hero.background,
        width: 1200,
        height: 630,
        alt: "Dandeli Kalivana Resort nestled in the Western Ghats rainforest",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dandeli Kalivana Resort | Best Resort in Dandeli",
    description:
      "Luxury cottages, commando tents, Kali River white-water rafting & jungle safaris in Dandeli, Karnataka.",
    images: [MEDIA_ASSETS.hero.background],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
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
  const resortSchema = {
    "@context": "https://schema.org",
    "@type": ["Resort", "LocalBusiness"],
    name: RESORT_INFO.name,
    description:
      "Luxury jungle resort in Dandeli, Karnataka offering cottages, commando tents, camping tents, group dormitories, white-water rafting, and Kali Tiger Reserve safaris.",
    url: RESORT_INFO.siteUrl,
    telephone: "+91-99458-91026",
    image: [MEDIA_ASSETS.hero.background, MEDIA_ASSETS.rooms.luxuryCottage],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dandeli",
      addressRegion: "Karnataka",
      postalCode: "581325",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 15.2361,
      longitude: 74.6173,
    },
    hasMap: RESORT_INFO.mapsUrl,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
      { "@type": "LocationFeatureSpecification", name: "White Water Rafting", value: true },
      { "@type": "LocationFeatureSpecification", name: "Rain Dance with DJ", value: true },
      { "@type": "LocationFeatureSpecification", name: "Evening Campfire", value: true },
      { "@type": "LocationFeatureSpecification", name: "Malnad Veg & Non-Veg Buffet", value: true },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#070D0A] text-[#F5F2EB] selection:bg-[#D99B26]/30 selection:text-[#F5F2EB]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(resortSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
