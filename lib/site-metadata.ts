import type { Metadata } from "next";
import { PHARMACY } from "./pharmacy";

export const SITE_TITLE = `${PHARMACY.name} | ${PHARMACY.address.full}`;

export const SITE_DESCRIPTION = `Trusted pharmacy in ${PHARMACY.address.full}, Bangladesh. Browse 2,100+ medicines, tablets, syrups & surgical supplies at ${PHARMACY.domain}. Open 8 AM – 10 PM. Call ${PHARMACY.phone}.`;

export const SITE_KEYWORDS = [
  "Bayajid Pharmacy",
  "bayajid.com",
  "pharmacy Birganj",
  "pharmacy Dinajpur",
  "medicine shop Birganj",
  "surgical supplies Dinajpur",
  "OTC medicine Bangladesh",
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
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return PHARMACY.website;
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
    authors: [{ name: PHARMACY.name, url: PHARMACY.website }],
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
