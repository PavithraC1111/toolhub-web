import Image from "next/image";

import { AdBanner } from "@/components/ad-banner";
import { DownloadAppCta } from "@/components/download-app-cta";
import { HomeHero } from "@/components/home/home-hero";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Free QR Code Generator Online",
  description:
    "Create QR codes instantly for URL, text, WiFi, and more. Free QR generator with PNG and SVG downloads plus built-in scanning.",
  path: "/",
  keywords: [
    "qr code generator",
    "free qr generator",
    "qr code maker",
    "wifi qr code generator",
    "qr scanner online",
  ],
});

const features = [
  {
    title: "Generate QR codes for URLs, text, and WiFi",
    description: "Build clean QR codes for landing pages, contact details, WiFi access, and digital campaigns in seconds.",
  },
  {
    title: "Download PNG or SVG instantly",
    description: "Export crisp assets for social media, print materials, product packaging, menus, and presentations.",
  },
  {
    title: "Scan QR from images online",
    description: "Upload screenshots or photos to decode QR content in the browser without adding extra software.",
  },
];

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "QuickQR",
  url: SITE_URL,
  description: "Create and scan QR codes instantly with QuickQR.",
};

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "QuickQR",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  url: SITE_URL,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10 sm:gap-16 sm:px-6 lg:px-8">
        <HomeHero />

        <Reveal>
          <AdBanner
            slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME}
            label="Homepage Ad"
            className="mt-0"
          />
        </Reveal>

        <Reveal>
          <section aria-labelledby="wifi-cta-heading" className="space-y-5">
            <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Featured Tool</p>
                <h2 id="wifi-cta-heading" className="text-2xl font-semibold text-white">
                  Share WiFi access with one scan
                </h2>
                <p className="max-w-2xl text-sm leading-7 text-zinc-400">
                  Create a WiFi QR code for guest networks, cafes, offices, and events with a clean instant preview.
                </p>
              </div>
              <ButtonLink href="/wifi-qr">Try WiFi QR Generator</ButtonLink>
            </Card>
          </section>
        </Reveal>

        <Reveal>
          <section aria-labelledby="features-heading" className="space-y-5">
            <h2 id="features-heading" className="text-2xl font-semibold text-white sm:text-3xl">
              Built for faster publishing, scanning, and sharing
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Reveal key={feature.title} delay={0.05 * index}>
                  <Card>
                    <h3 className="text-lg font-medium text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">{feature.description}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="download-app" aria-labelledby="app-promo-heading" className="space-y-5">
            <h2 id="app-promo-heading" className="text-2xl font-semibold text-white sm:text-3xl">
              Download QuickQR App
            </h2>
            <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
              <Reveal delay={0.05}>
                <DownloadAppCta />
              </Reveal>
              <Reveal delay={0.1}>
                <Card className="overflow-hidden p-0">
                  <Image
                    src="/quickqr-app-preview.svg"
                    alt="QuickQR app preview"
                    width={640}
                    height={420}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </Card>
              </Reveal>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
