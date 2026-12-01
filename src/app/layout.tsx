import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sultanayurwellness.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sultan Ayur Wellness — Pure Ayurvedic Remedies, Men's Vitality & Holistic Care",
    template: "%s | Sultan Ayur Wellness",
  },
  description:
    "Shop 35+ authentic GMP & AYUSH certified Ayurvedic formulations by Sultan Ayur Wellness. Men's vitality, Sultan Fire Capsule, Urja Gold, Female Care, Diabetes & Immunity remedies with 100% Free & Secret Delivery across India.",
  keywords: [
    "Sultan Ayur Wellness",
    "Ayurvedic men's vitality",
    "Sultan Fire Capsule",
    "Sultan Fire Spray",
    "Urja Gold Testosterone Booster",
    "Viron Forte Extra Time Kit",
    "Thunder Man Capsules",
    "Female Care Range PCOD PCOS",
    "GMP Certified Ayurveda India",
    "AYUSH Approved Herbal Medicine",
    "Bilaspur Himachal Pradesh Ayurveda",
  ],
  authors: [{ name: "Sultan Ayur Wellness" }, { name: "Jatin" }],
  creator: "Jatin",
  publisher: "Sultan Ayur Wellness",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sultan Ayur Wellness",
    title: "Sultan Ayur Wellness — Pure Ayurvedic Remedies & Men's Vitality",
    description:
      "100% pure, GMP & AYUSH certified Ayurvedic products with Free & Secret Delivery across India. Direct WhatsApp consultation: +91 97116 81827.",
    images: [
      {
        url: "/assets/images/banner-1.jpg",
        width: 1200,
        height: 675,
        alt: "Sultan Ayur Wellness — Pure Ayurvedic Formulations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sultan Ayur Wellness — Pure Ayurvedic Remedies",
    description:
      "35+ GMP & AYUSH certified Ayurvedic formulations for vitality, stamina, and holistic wellness across India.",
    images: ["/assets/images/banner-1.jpg"],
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
  other: {
    "geo.region": "IN-HP",
    "geo.placename": "Bilaspur, Himachal Pradesh",
    "geo.position": "31.3408;76.7620",
    ICBM: "31.3408, 76.7620",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body style={{ fontFamily: "var(--font-sans), sans-serif" }}>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
