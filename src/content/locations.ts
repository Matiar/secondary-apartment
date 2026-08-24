export type LocationGuide = {
  slug: string;
  name: string;
  note: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  suits: string;
  buyerNotes: string;
  sellerNotes: string;
};

export const locations: LocationGuide[] = [
  {
    slug: "gulshan",
    name: "Gulshan",
    note: "Corporate & premium family living",
    metaTitle: "Resale apartments in Gulshan, Dhaka",
    metaDescription:
      "Buy or sell verified secondary apartments in Gulshan. Market-aligned valuation, guided viewings, and a trust-first resale process in one of Dhaka’s prime neighborhoods.",
    headline: "Resale apartments in Gulshan, Dhaka",
    intro:
      "Gulshan is one of Dhaka’s most established premium corridors — corporate offices, diplomatic traffic, and family buildings with lift, parking, and stronger documentation than many other parts of the city. We focus on verified secondary apartments here, not off-plan noise.",
    suits:
      "Buyers who want a prime address with daily convenience, and owners who need a discreet, well-priced sale rather than an open-ended listing.",
    buyerNotes:
      "Shortlist by block, floor, parking, and document clarity. Gulshan resale prices move with comparable sales — we help you read that range before you visit.",
    sellerNotes:
      "Presentation and pricing matter more than volume. A market-aligned valuation and screened buyers typically close faster than a wide, unfocused listing.",
  },
  {
    slug: "banani",
    name: "Banani",
    note: "High-demand, lifestyle-centric blocks",
    metaTitle: "Resale apartments in Banani, Dhaka",
    metaDescription:
      "Verified resale apartments in Banani, Dhaka. Browse featured secondary inventory and get guidance on buying or selling in this high-demand neighborhood.",
    headline: "Resale apartments in Banani, Dhaka",
    intro:
      "Banani combines residential blocks with a dense lifestyle streetscape — restaurants, offices, and compact premium buildings. Secondary apartments here often trade on light, corner positions, and walkable daily life.",
    suits:
      "Professionals and small families who want a prime Dhaka location without moving as far north as Uttara or as far south as Dhanmondi.",
    buyerNotes:
      "Ask about parking rights, generator, and whether the building is predominantly residential. Corner units with natural light are usually the first to be shortlisted.",
    sellerNotes:
      "Banani buyers move quickly when the price matches recent resales. A clean document pack and premium photos reduce back-and-forth.",
  },
  {
    slug: "dhanmondi",
    name: "Dhanmondi",
    note: "Schools, parks, and established neighborhoods",
    metaTitle: "Resale apartments in Dhanmondi, Dhaka",
    metaDescription:
      "Family-focused resale apartments in Dhanmondi. Dhaka Prime Flips helps buyers and sellers with verified secondary apartments near schools, lakes, and established streets.",
    headline: "Resale apartments in Dhanmondi, Dhaka",
    intro:
      "Dhanmondi remains a family favorite: schools, lakes, parks, and older residential streets with a mix of classic and renovated buildings. Resale apartments here are often chosen for layout and neighborhood, not just finishes.",
    suits:
      "Families who want established amenities and owners of larger 3–4 bed homes who need a structured sale.",
    buyerNotes:
      "Compare road access, floor, and proximity to schools. Larger footprints are common — confirm lift, parking, and service-charge norms before you offer.",
    sellerNotes:
      "Family buyers value a calm viewing process. We screen for budget fit and timeline so you are not hosting endless walkthroughs.",
  },
  {
    slug: "uttara",
    name: "Uttara",
    note: "Planned areas with strong buyer interest",
    metaTitle: "Resale apartments in Uttara, Dhaka",
    metaDescription:
      "Secondary apartments in selected Uttara sectors. Get help buying or selling a verified resale apartment in this planned northern Dhaka neighborhood.",
    headline: "Resale apartments in Uttara, Dhaka",
    intro:
      "Uttara’s planned sectors attract buyers who want order, relatively newer stock, and a northern Dhaka base. We work selected sectors where documentation and demand support a clean secondary transaction.",
    suits:
      "Buyers relocating north for work or airport access, and owners who want a valuation grounded in sector-by-sector comparables.",
    buyerNotes:
      "Sector, road width, and building age change the price as much as size. We help you shortlist sectors that match budget and daily commute.",
    sellerNotes:
      "Uttara has deep buyer interest, but pricing still has to match the sector. A focused listing outperforms a generic “Uttara apartment” post.",
  },
  {
    slug: "bashundhara",
    name: "Bashundhara R/A",
    note: "Modern developments and growing demand",
    metaTitle: "Resale apartments in Bashundhara R/A, Dhaka",
    metaDescription:
      "Buy or sell secondary apartments in Bashundhara Residential Area. Modern buildings, larger layouts, and a guided resale process with Dhaka Prime Flips.",
    headline: "Resale apartments in Bashundhara R/A, Dhaka",
    intro:
      "Bashundhara R/A is known for newer developments, wider roads, and apartments with more contemporary layouts. Secondary stock here often appeals to buyers who want modern buildings without a primary-market wait.",
    suits:
      "Buyers looking for relatively newer construction and owners who need a clear price band in a still-evolving resale market.",
    buyerNotes:
      "Check completion quality, parking allocation, and association rules. Newer does not always mean simpler paperwork — we still run the same verification steps.",
    sellerNotes:
      "Demand is growing, but buyers compare finishes aggressively. Premium presentation and a realistic valuation keep the sale moving.",
  },
  {
    slug: "baridhara",
    name: "Baridhara",
    note: "Quiet, premium pockets",
    metaTitle: "Resale apartments in Baridhara, Dhaka",
    metaDescription:
      "Quiet, premium resale apartments in selected Baridhara pockets. Verified secondary inventory and a discreet buying or selling process in Dhaka.",
    headline: "Resale apartments in Baridhara, Dhaka",
    intro:
      "Selected Baridhara pockets are quieter and more residential than neighboring commercial strips. Secondary apartments here are typically premium, lower-volume, and sold with more discretion.",
    suits:
      "Buyers who prioritize calm streets and privacy, and owners who want a screened, trust-first sale rather than broad public marketing.",
    buyerNotes:
      "Inventory is thinner. Share requirements early so we can match you when a verified apartment becomes available.",
    sellerNotes:
      "A smaller, serious buyer pool is an advantage if pricing is right. We position the home carefully and limit low-quality inquiries.",
  },
];

export function getLocationBySlug(slug: string): LocationGuide | undefined {
  return locations.find((location) => location.slug === slug);
}

export function locationPath(location: LocationGuide): string {
  return `/locations/${location.slug}`;
}
