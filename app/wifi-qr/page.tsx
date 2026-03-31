import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

import { WifiQrClient } from "./wifi-qr-client";

export const metadata = createPageMetadata({
  title: "WiFi QR Code Generator - Share WiFi Easily",
  description:
    "Generate WiFi QR codes instantly. Share your WiFi password securely using QR code. Free WiFi QR generator online.",
  path: "/wifi-qr",
  keywords: [
    "wifi qr code generator",
    "share wifi qr",
    "wifi qr code free",
    "connect wifi using qr",
  ],
});

export default function WifiQrPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:gap-12 sm:px-6 lg:px-8">
      <Reveal>
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-quickqr-card/95 px-6 py-10 text-center shadow-[0_24px_64px_rgba(0,0,0,0.28)] sm:px-8 sm:py-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(187,134,252,0.18),transparent_62%)]" />
          <div className="relative mx-auto max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">QuickQR WiFi Tools</p>
            <h1 className="text-3xl font-semibold text-white sm:text-5xl">
              WiFi QR Code Generator
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
              Create a WiFi QR code instantly so guests can connect without typing long
              passwords. Fill in your network details, preview the code, and download it as PNG.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <ButtonLink href="/qr-generator" variant="outline">
                Back to QR Generator
              </ButtonLink>
              <ButtonLink href="/scan-qr" variant="ghost">
                Scan QR Online
              </ButtonLink>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.05}>
        <WifiQrClient />
      </Reveal>
    </div>
  );
}
