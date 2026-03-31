import { AdBanner } from "@/components/ad-banner";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

import { QrGeneratorClient } from "./qr-generator-client";

export const metadata = createPageMetadata({
  title: "Free QR Code Generator Online",
  description:
    "Create QR codes online for URLs, text, and WiFi. Download QR codes as PNG or SVG with a fast free QR generator.",
  path: "/qr-generator",
  keywords: [
    "qr code generator",
    "free qr code generator online",
    "qr code maker",
    "wifi qr code generator",
    "download qr code svg",
  ],
});

export default function QrGeneratorPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">QR Generator</h1>
          <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Create QR code free with support for text, URLs, and share-ready downloads in PNG or SVG.
          </p>
          <ButtonLink href="/#download-app" variant="outline">
            Download QuickQR App
          </ButtonLink>
        </header>
      </Reveal>

      <Reveal delay={0.05}>
        <QrGeneratorClient />
      </Reveal>

      <Reveal delay={0.08}>
        <AdBanner
          slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_GENERATOR}
          label="QR Generator Ad"
        />
      </Reveal>
    </div>
  );
}
