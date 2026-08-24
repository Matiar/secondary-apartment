import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, Clock3, FileCheck2, Scale } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apartment valuation in prime Dhaka",
  description:
    "Get a market-aligned valuation for a resale apartment in Gulshan, Banani, Dhanmondi, and other prime Dhaka neighborhoods. Clear inputs, a defined timeline, and a usable price range.",
  path: "/valuation",
});

const inputs = [
  "Location and building (Gulshan, Banani, Dhanmondi, or another prime area)",
  "Approximate size in square feet, floor, and facing",
  "Parking, lift, and generator details",
  "Document status and any recent comparable sales you know",
];

const includes = [
  "A market-aligned asking range, not a single speculative number",
  "Notes on buyer demand in your neighborhood",
  "A recommended presentation and viewing plan",
  "Clear next steps if you decide to sell with us",
];

export default function ValuationPage() {
  return (
    <PageShell
      title="Apartment valuation in prime Dhaka"
      description="A structured valuation for secondary apartments — so you can price with confidence before you go to market."
      breadcrumbs={[
        { href: "/", label: "Home" },
        { label: "Valuation" },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardContent className="py-7">
            <span className="grid size-10 place-items-center rounded-2xl bg-background/70 shadow-soft">
              <ClipboardList className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold tracking-tight">What we need</h2>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
              {inputs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-7">
            <span className="grid size-10 place-items-center rounded-2xl bg-background/70 shadow-soft">
              <Clock3 className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold tracking-tight">Timeline</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Share the basics and we typically return an initial range within a few
              business days. A site visit, if needed, tightens the band before you list.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-7">
            <span className="grid size-10 place-items-center rounded-2xl bg-background/70 shadow-soft">
              <Scale className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold tracking-tight">What the range includes</h2>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardContent className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
              <FileCheck2 className="size-4" aria-hidden="true" />
              Ready for a valuation?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Request a valuation from the sell page. We’ll follow up with next steps.
            </p>
          </div>
          <Button size="lg" asChild>
            <Link href="/sell">
              Request a valuation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </PageShell>
  );
}
