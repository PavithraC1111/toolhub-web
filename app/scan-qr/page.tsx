import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

import { QrScannerClient } from "./qr-scanner-client";

export const metadata = createPageMetadata({
  title: "Scan QR Code Online From Image",
  description:
    "Scan QR code online from image, screenshot, or photo. QuickQR decodes QR content instantly in your browser.",
  path: "/scan-qr",
  keywords: [
    "scan qr code online from image",
    "qr scanner online",
    "scan qr from screenshot",
    "qr code reader online",
    "decode qr code image",
  ],
});

export default function ScanQrPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">QR Scanner</h1>
          <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Decode QR codes from screenshots and uploaded images, then copy or open the result in one click.
          </p>
          <ButtonLink href="/#download-app" variant="outline">
            Download QuickQR App
          </ButtonLink>
        </header>
      </Reveal>

      <Reveal delay={0.05}>
        <QrScannerClient />
      </Reveal>
    </div>
  );
}
