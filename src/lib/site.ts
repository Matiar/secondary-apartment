/**
 * Canonical site identity for metadata, sitemap, robots, and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL to the production origin (no trailing slash)
 * before launch so canonicals, Open Graph URLs, and the sitemap are correct.
 */
export const site = {
  name: "Dhaka Prime Flips",
  shortName: "DPF",
  tagline: "Verified secondary apartments in Dhaka",
  description:
    "Dhaka Prime Flips helps buyers find verified secondary apartments in prime Dhaka locations — and helps owners sell with professional valuation and a guided transaction process.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  email: "hello@dhakaprimeflips.com",
  locale: "en_US",
  serviceAreaLabel: "Gulshan–Banani–Dhanmondi, Dhaka",
  address: {
    locality: "Dhaka",
    region: "Dhaka Division",
    country: "BD",
  },
  /** Omit from schema and public contact blocks until a real number is confirmed. */
  phone: undefined as string | undefined,
  social: {
    linkedin: undefined as string | undefined,
    whatsapp: undefined as string | undefined,
    facebook: undefined as string | undefined,
  },
} as const;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized === "/" ? "" : normalized}`;
}
