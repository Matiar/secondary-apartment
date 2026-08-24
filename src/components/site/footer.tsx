import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { locations } from "@/content/locations";
import { Brand } from "@/components/site/brand";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export function Footer() {
  const socialLinks = [
    site.social.linkedin ? { href: site.social.linkedin, label: "LinkedIn" } : null,
    site.social.facebook ? { href: site.social.facebook, label: "Facebook" } : null,
    site.social.whatsapp ? { href: site.social.whatsapp, label: "WhatsApp" } : null,
  ].filter((item): item is { href: string; label: string } => Boolean(item));

  return (
    <footer className="border-t border-border/50 bg-background">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Brand />
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              A premium Dhaka-based real estate trading company focused on verified
              secondary apartments in prime locations. Buy confidently. Sell faster.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-3">
            <div>
              <p className="text-sm font-semibold">Navigate</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <Link className="hover:text-foreground" href="/buy">
                    Buy
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/sell">
                    Sell
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/process">
                    How it works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold">Company</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>
                  <Link className="hover:text-foreground" href="/contact">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/locations">
                    Prime locations
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/valuation">
                    Valuation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold">Neighborhoods</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {locations.slice(0, 4).map((location) => (
                  <li key={location.slug}>
                    <Link className="hover:text-foreground" href={`/locations/${location.slug}`}>
                      {location.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-3 space-y-3 text-sm text-muted">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{site.serviceAreaLabel}</span>
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <a className="hover:text-foreground" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              {socialLinks.map((item) => (
                <li key={item.href}>
                  <a className="hover:text-foreground" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/50 pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="max-w-2xl leading-5">
            Featured listings are illustrative of the inventory we curate. Availability
            and pricing are confirmed on request.
          </p>
        </div>
      </Container>
    </footer>
  );
}
