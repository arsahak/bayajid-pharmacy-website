import type { Metadata } from "next";
import { PHARMACY } from "./pharmacy";

export const SITE_TITLE =
  "Bayajid Pharmacy & Surgical | Birganj, Dinajpur, Bangladesh";

export const SITE_DESCRIPTION =
  "Trusted pharmacy in Birganj, Dinajpur, Bangladesh. Browse 2,100+ medicines, tablets, syrups, capsules & surgical supplies. Open daily 8 AM – 10 PM. Call +880 1820-250279.";

export const SITE_KEYWORDS = [
  "Bayajid Pharmacy",
  "pharmacy Birganj",
  "pharmacy Dinajpur",
  "medicine shop Bangladesh",
  "surgical supplies Dinajpur",
  "OTC medicine",
  "pharmacy near me",
  "ঔষধের দোকান বীরগঞ্জ",
  "ফার্মেসি দিনাজপুর",
];

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function buildSiteMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_TITLE,
      template: `%s | ${PHARMACY.shortName}`,
    },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    applicationName: PHARMACY.name,
    authors: [{ name: PHARMACY.name }],
    creator: PHARMACY.name,
    publisher: PHARMACY.name,
    formatDetection: {
      telephone: true,
      email: false,
      address: true,
    },
    openGraph: {
      type: "website",
      locale: "bn_BD",
      alternateLocale: ["en_US"],
      url: siteUrl,
      siteName: PHARMACY.name,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      countryName: "Bangladesh",
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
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
    alternates: {
      canonical: siteUrl,
    },
    category: "health",
  };
}
