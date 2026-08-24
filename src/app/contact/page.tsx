import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact a Dhaka resale apartment advisor",
  description:
    "Talk to Dhaka Prime Flips about buying or selling a verified secondary apartment in Gulshan, Banani, Dhanmondi, and other prime Dhaka locations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell
      title="Contact Dhaka Prime Flips"
      description="Tell us what you need. We’ll respond with next steps for buying or selling a secondary apartment in prime Dhaka."
      breadcrumbs={[
        { href: "/", label: "Home" },
        { label: "Contact" },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card>
            <CardContent className="py-8">
              <p className="text-sm font-semibold tracking-tight">Send a message</p>
              <form className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name">
                    <Input placeholder="Your name" />
                  </Field>
                  <Field label="Phone">
                    <Input placeholder="+880 1X XXXX XXXX" inputMode="tel" />
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email (optional)">
                    <Input placeholder="hello@example.com" inputMode="email" />
                  </Field>
                  <Field label="I am a">
                    <Input placeholder="Buyer / Seller" />
                  </Field>
                </div>
                <Field label="Message">
                  <Textarea placeholder="Share your budget / area or your apartment details..." />
                </Field>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button size="lg" type="button">
                    Submit
                  </Button>
                  <p className="text-xs text-muted">
                    We’ll reply with next steps by email or phone.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <div className="grid gap-4">
            <Info
              icon={<MapPin className="size-4" aria-hidden="true" />}
              title="Service area"
              value={site.serviceAreaLabel}
            />
            <Info
              icon={<Mail className="size-4" aria-hidden="true" />}
              title="Email"
              value={site.email}
            />
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-muted">{label}</span>
      {children}
    </label>
  );
}

function Info({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <Card>
      <CardContent className="py-6">
        <div className="flex items-start gap-3">
          <span className="grid size-9 place-items-center rounded-2xl bg-background/70 shadow-soft">
            {icon}
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight">{title}</p>
            <p className="mt-1 text-sm text-muted">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

