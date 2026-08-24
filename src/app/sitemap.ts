import type { MetadataRoute } from "next";

import { listings } from "@/content/listings";
import { locations } from "@/content/locations";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/buy"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/sell"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/process"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/valuation"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/locations"), lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const locationRoutes: MetadataRoute.Sitemap = locations.map((location) => ({
    url: absoluteUrl(`/locations/${location.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const listingRoutes: MetadataRoute.Sitemap = listings.map((listing) => ({
    url: absoluteUrl(`/buy/${listing.slug}`),
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
    images: [absoluteUrl(listing.imageSrc)],
  }));

  return [...staticRoutes, ...locationRoutes, ...listingRoutes];
}
