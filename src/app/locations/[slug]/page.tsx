import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Bath, Bed, MapPin, Ruler } from "lucide-react";

import { locationFaqs } from "@/content/faq";
import { getListingsByArea, listingPath } from "@/content/listings";
import {
  getLocationBySlug,
  locationPath,
  locations,
} from "@/content/locations";
import { FaqSection } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type LocationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};
  return pageMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: locationPath(location),
  });
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const matches = getListingsByArea(location.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: location.name, path: locationPath(location) },
  ];

  return (
    <PageShell
      title={location.headline}
      description={location.intro}
      breadcrumbs={[
        { href: "/", label: "Home" },
        { href: "/locations", label: "Locations" },
        { label: location.name },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <div className="flex flex-col gap-8">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardContent className="py-7">
              <h2 className="text-sm font-semibold tracking-tight">Who it suits</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{location.suits}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-7">
              <h2 className="text-sm font-semibold tracking-tight">For buyers</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{location.buyerNotes}</p>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardContent className="py-7">
              <h2 className="text-sm font-semibold tracking-tight">For sellers</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{location.sellerNotes}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild>
                  <Link href="/sell">Request a valuation</Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/buy">Browse listings</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <section>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight">
              Featured listings in {location.name}
            </h2>
            <Button variant="secondary" asChild>
              <Link href="/buy">
                All listings
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          {matches.length > 0 ? (
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {matches.map((listing) => (
                <Card key={listing.id} className="overflow-hidden">
                  <Link href={listingPath(listing)} className="group block">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={listing.imageSrc}
                        alt={listing.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        {listing.badges.map((badge) => (
                          <Badge key={badge} className="bg-background/60">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <CardContent className="pt-5">
                      <h3 className="text-sm font-semibold tracking-tight group-hover:underline">
                        {listing.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {listing.location}
                      </p>
                      <p className="mt-3 text-sm font-semibold">{listing.priceBdt}</p>
                      <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Bed className="size-3.5" aria-hidden="true" />
                          {listing.beds}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Bath className="size-3.5" aria-hidden="true" />
                          {listing.baths}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Ruler className="size-3.5" aria-hidden="true" />
                          {listing.sqft}
                        </span>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-5">
              <CardContent className="py-8">
                <p className="text-sm text-muted">
                  We don’t currently feature a public listing in {location.name}. Share
                  your budget or property details and we’ll outline next steps.
                </p>
                <div className="mt-4">
                  <Button asChild>
                    <Link href="/contact">Talk to an advisor</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </section>

        <FaqSection items={locationFaqs(location.name)} />
      </div>
    </PageShell>
  );
}
