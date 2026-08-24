import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, Bed, MapPin, Ruler } from "lucide-react";

import {
  getListingBySlug,
  listingMetaTitle,
  listingPath,
  listings,
} from "@/content/listings";
import { getLocationBySlug, locationPath } from "@/content/locations";
import { JsonLd } from "@/components/seo/json-ld";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apartmentJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type ListingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ListingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return {};
  return pageMetadata({
    title: listingMetaTitle(listing),
    description: listing.description,
    path: listingPath(listing),
  });
}

export default async function ListingPage({ params }: ListingPageProps) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const area = getLocationBySlug(listing.areaSlug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Buy", path: "/buy" },
    { name: listing.title, path: listingPath(listing) },
  ];

  return (
    <PageShell
      title={listing.title}
      description={`${listing.beds}-bed resale apartment in ${listing.location}. Featured listing — availability confirmed on request.`}
      breadcrumbs={[
        { href: "/", label: "Home" },
        { href: "/buy", label: "Buy" },
        { label: listing.title },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={apartmentJsonLd(listing)} />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card className="overflow-hidden">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={listing.imageSrc}
                alt={listing.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <CardContent className="py-6">
              <div className="flex flex-wrap gap-2">
                {listing.badges.map((badge) => (
                  <Badge key={badge}>{badge}</Badge>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{listing.description}</p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card>
            <CardContent className="py-8">
              <p className="text-xs font-medium text-muted">Asking price</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{listing.priceBdt}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-sm text-muted">
                <MapPin className="size-4" aria-hidden="true" />
                {listing.location}
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-muted">
                <Spec icon={<Bed className="size-4" aria-hidden="true" />} label="Beds" value={`${listing.beds}`} />
                <Spec icon={<Bath className="size-4" aria-hidden="true" />} label="Baths" value={`${listing.baths}`} />
                <Spec icon={<Ruler className="size-4" aria-hidden="true" />} label="Size" value={`${listing.sqft} sqft`} />
              </div>
              {area ? (
                <p className="mt-5 text-sm text-muted">
                  Neighborhood guide:{" "}
                  <Link href={locationPath(area)} className="font-medium text-foreground underline-offset-4 hover:underline">
                    Resale apartments in {area.name}
                  </Link>
                </p>
              ) : null}
              <div className="mt-6 flex flex-col gap-2">
                <Button size="lg" asChild>
                  <Link href="/contact">Request a viewing</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/buy">Back to listings</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-surface/60 px-3 py-3">
      <div className="flex items-center gap-2 text-foreground">
        {icon}
        <span className="font-medium">{value}</span>
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wide">{label}</p>
    </div>
  );
}
