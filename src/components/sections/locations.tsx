"use client";

import Link from "next/link";
import { MapPinned } from "lucide-react";

import { locationPath, locations } from "@/content/locations";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export function LocationsSection() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Prime Dhaka focus"
            title="We specialize in high-trust neighborhoods"
            description="Our processes and network are built around Dhaka’s prime resale apartment corridors."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location, idx) => (
            <Reveal key={location.slug} delay={idx * 0.03}>
              <Link href={locationPath(location)} className="block h-full">
                <Card className="h-full transition-transform duration-300 hover:-translate-y-0.5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 place-items-center rounded-2xl bg-background/70 shadow-soft">
                        <MapPinned className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold tracking-tight">
                          {location.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{location.note}</p>
                      </div>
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
