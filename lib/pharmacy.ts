import type { TranslationKey } from "./translations";

export const PHARMACY = {
  name: "Bayajid Pharmacy & Surgical",
  shortName: "Bayajid Pharmacy",
  tagline: "& Surgical",
  domain: "bayajid.com",
  website: "https://bayajid.com",
  address: {
    /** Display address on site */
    full: "Birganj, Dinajpur",
    /** Used for Google Maps search */
    mapsQuery: "Birganj, Dinajpur, Bangladesh",
  },
  phone: "+880 1780-516773",
  phoneTel: "+8801780516773",
  hours: "8:00 AM – 10:00 PM",
  hoursNote: "Daily",
} as const;

export const NAV_ITEMS: { href: string; labelKey: TranslationKey }[] = [
  { href: "#products", labelKey: "navProducts" },
  { href: "#about", labelKey: "navAbout" },
  { href: "#services", labelKey: "navServices" },
  { href: "#contact", labelKey: "navContact" },
];
