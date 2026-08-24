"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, Bed, MapPin, MoveRight, Ruler } from "lucide-react";

import { listingPath, listings } from "@/content/listings";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export function ListingsPreview() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Verified inventory"
              title="Premium resale apartments in prime Dhaka locations"
              description="Featured secondary apartments in Gulshan, Banani, and Dhanmondi — clear details, high-quality presentation. Availability confirmed on request."
            />
          </Reveal>
          <Reveal delay={0.05}>
            <Button variant="secondary" asChild>
              <Link href="/buy">
                View all listings
                <MoveRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {listings.map((listing, idx) => (
            <Reveal key={listing.id} delay={idx * 0.05}>
              <Link href={listingPath(listing)} className="group block">
                <Card className="h-full overflow-hidden transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={listing.imageSrc}
                      alt={listing.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {listing.badges.map((badge) => (
                        <Badge key={badge} variant="subtle" className="bg-background/60">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {listing.title}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/85">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {listing.location}
                        </p>
                      </div>
                      <p className="shrink-0 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-900">
                        {listing.priceBdt}
                      </p>
                    </div>
                  </div>
                  <CardContent className="pt-5">
                    <div className="grid grid-cols-3 gap-2 text-xs text-muted">
                      <Spec icon={<Bed className="size-4" aria-hidden="true" />} value={`${listing.beds} beds`} />
                      <Spec icon={<Bath className="size-4" aria-hidden="true" />} value={`${listing.baths} baths`} />
                      <Spec icon={<Ruler className="size-4" aria-hidden="true" />} value={`${listing.sqft} sqft`} />
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                      View listing
                      <MoveRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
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
