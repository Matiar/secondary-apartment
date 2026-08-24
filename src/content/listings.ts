export type Listing = {
  id: string;
  slug: string;
  title: string;
  location: string;
  areaSlug: string;
  beds: number;
  baths: number;
  sqft: number;
  priceBdt: string;
  imageSrc: string;
  badges: string[];
  description: string;
};

export const listings: Listing[] = [
  {
    id: "l1",
    slug: "gulshan-2-3-bed-sunny-apartment",
    title: "Sunny 3-bed apartment with lift & parking",
    location: "Gulshan 2, Dhaka",
    areaSlug: "gulshan",
    beds: 3,
    baths: 3,
    sqft: 1720,
    priceBdt: "৳ 3.45 Cr",
    imageSrc: "/images/apartment-1.jpg",
    badges: ["Verified", "Ready-to-move"],
    description:
      "A featured 3-bedroom resale apartment in Gulshan 2 with lift, parking, and strong natural light. Built for buyers who want a verified secondary apartment in one of Dhaka’s prime corridors. Availability is confirmed on request.",
  },
  {
    id: "l2",
    slug: "banani-3-bed-corner-apartment",
    title: "Corner unit, excellent natural light",
    location: "Banani, Dhaka",
    areaSlug: "banani",
    beds: 3,
    baths: 3,
    sqft: 1650,
    priceBdt: "৳ 3.15 Cr",
    imageSrc: "/images/apartment-2.jpg",
    badges: ["Verified", "Prime"],
    description:
      "A featured 3-bedroom corner resale apartment in Banani with excellent natural light. Typical of the verified secondary inventory we present in this high-demand lifestyle neighborhood. Availability is confirmed on request.",
  },
  {
    id: "l3",
    slug: "dhanmondi-4-bed-family-apartment",
    title: "Family-friendly layout near schools",
    location: "Dhanmondi, Dhaka",
    areaSlug: "dhanmondi",
    beds: 4,
    baths: 4,
    sqft: 2050,
    priceBdt: "৳ 3.95 Cr",
    imageSrc: "/images/apartment-3.jpg",
    badges: ["Verified", "Valuation-ready"],
    description:
      "A featured 4-bedroom family resale apartment in Dhanmondi, close to schools and established neighborhood amenities. An example of the verified secondary apartments we help buyers shortlist and owners sell. Availability is confirmed on request.",
  },
];

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((listing) => listing.slug === slug);
}

export function getListingsByArea(areaSlug: string): Listing[] {
  return listings.filter((listing) => listing.areaSlug === areaSlug);
}

export function listingPath(listing: Listing): string {
  return `/buy/${listing.slug}`;
}

export function listingMetaTitle(listing: Listing): string {
  return `${listing.beds}-bed apartment in ${listing.location} for sale`;
}
