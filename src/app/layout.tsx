import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { JsonLd } from "@/components/seo/json-ld";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dhaka Prime Flips — Verified Secondary Apartments in Dhaka",
    template: "%s — Dhaka Prime Flips",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dhaka Prime Flips — Verified Secondary Apartments in Dhaka",
    description: site.description,
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhaka Prime Flips — Verified Secondary Apartments in Dhaka",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
