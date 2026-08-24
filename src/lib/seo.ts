import type { Metadata } from "next";

import type { FaqItem } from "@/content/faq";
import type { Listing } from "@/content/listings";
import { listingPath } from "@/content/listings";
import { locations } from "@/content/locations";
import { absoluteUrl, site } from "@/lib/site";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: site.name,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    areaServed: {
      "@type": "City",
      name: "Dhaka",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    knowsAbout: [
      "Secondary apartments",
      "Resale apartments",
      "Apartment valuation",
      ...locations.map((location) => `Resale apartments in ${location.name}`),
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function apartmentJsonLd(listing: Listing) {
  const url = absoluteUrl(listingPath(listing));
  return {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: listing.title,
    description: listing.description,
    url,
    image: absoluteUrl(listing.imageSrc),
    numberOfRooms: listing.beds,
    numberOfBathroomsTotal: listing.baths,
    floorSize: {
      "@type": "QuantitativeValue",
      value: listing.sqft,
      unitCode: "FTK",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: listing.location,
      addressRegion: "Dhaka",
      addressCountry: "BD",
    },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "BDT",
      description: `${listing.priceBdt}. Featured listing — availability confirmed on request.`,
      seller: { "@id": `${site.url}/#organization` },
    },
  };
}
