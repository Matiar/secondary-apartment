import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

import { faqs } from "@/content/faq";
import { getListingsByArea } from "@/content/listings";
import { locationPath, locations } from "@/content/locations";
import { FaqSection } from "@/components/seo/faq-section";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Prime Dhaka neighborhoods for resale apartments",
  description:
    "Neighborhood guides for buying and selling verified secondary apartments in Gulshan, Banani, Dhanmondi, Uttara, Bashundhara R/A, and Baridhara.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <PageShell
      title="Prime Dhaka neighborhoods for resale apartments"
      description="We specialize in high-trust Dhaka corridors. Use these guides to understand demand, then shortlist verified secondary apartments in the area that fits you."
      breadcrumbs={[
        { href: "/", label: "Home" },
        { label: "Locations" },
      ]}
    >
      <div className="flex flex-col gap-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => {
            const count = getListingsByArea(location.slug).length;
            return (
              <Card key={location.slug} className="h-full">
                <CardContent className="flex h-full flex-col py-6">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-background/70 shadow-soft">
                      <MapPinned className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold tracking-tight">
                        <Link href={locationPath(location)} className="hover:underline">
                          {location.name}
                        </Link>
                      </h2>
                      <p className="mt-1 text-sm text-muted">{location.note}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-6 text-muted">
                    {location.intro.slice(0, 140)}…
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xs text-muted">
                      {count > 0
                        ? `${count} featured listing${count > 1 ? "s" : ""}`
                        : "Guide available"}
                    </p>
                    <Button variant="secondary" size="sm" asChild>
                      <Link href={locationPath(location)}>
                        Read guide
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <FaqSection items={faqs.locations} />
      </div>
    </PageShell>
  );
}
