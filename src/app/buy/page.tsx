import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bath, Bed, MapPin, Ruler } from "lucide-react";

import { faqs } from "@/content/faq";
import { listingPath, listings } from "@/content/listings";
import { FaqSection } from "@/components/seo/faq-section";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Buy verified resale apartments in Dhaka",
  description:
    "Browse verified secondary apartments in Gulshan, Banani, Dhanmondi, and other prime Dhaka locations. Shortlist, visit, and close with a guided resale process.",
  path: "/buy",
});

export default function BuyPage() {
  return (
    <PageShell
      title="Buy verified secondary apartments in Dhaka"
      description="Featured resale inventory in prime neighborhoods — presented clearly so you can shortlist, visit, and close with confidence. Availability is confirmed on request."
      breadcrumbs={[
        { href: "/", label: "Home" },
        { label: "Buy" },
      ]}
    >
      <div className="flex flex-col gap-10">
        <div className="grid gap-4 lg:grid-cols-3">
          {listings.map((listing) => (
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
                  <h2 className="text-sm font-semibold tracking-tight group-hover:underline">
                    {listing.title}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {listing.location}
                  </p>
                  <p className="mt-3 text-sm font-semibold">{listing.priceBdt}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted">
                    <Spec icon={<Bed className="size-4" aria-hidden="true" />} value={`${listing.beds}`} />
                    <Spec icon={<Bath className="size-4" aria-hidden="true" />} value={`${listing.baths}`} />
                    <Spec icon={<Ruler className="size-4" aria-hidden="true" />} value={`${listing.sqft}`} />
                  </div>
                </CardContent>
              </Link>
              <CardContent className="pt-0">
                <div className="flex gap-2">
                  <Button className="flex-1" asChild>
                    <Link href="/contact">Request viewing</Link>
                  </Button>
                  <Button variant="secondary" className="flex-1" asChild>
                    <Link href={listingPath(listing)}>View details</Link>
                  </Button>
                </div>
                <p className="mt-3 text-xs text-muted">
                  Featured listing. Availability confirmed on request.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight">
                  Want help shortlisting?
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Tell us your location and budget. We’ll share verified matches in
                  Gulshan, Banani, Dhanmondi, and nearby prime areas.
                </p>
              </div>
              <Button size="lg" asChild>
                <Link href="/contact">Share requirements</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <FaqSection items={faqs.buy} />
      </div>
    </PageShell>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-surface/60 px-3 py-2">
      <span className="text-foreground">{icon}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
