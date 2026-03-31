import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function DownloadAppCta() {
  return (
    <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-white">Download QuickQR App</h2>
        <p className="max-w-xl text-sm leading-7 text-zinc-400">
          Generate and scan QR codes on the go with a clean, fast mobile experience.
        </p>
      </div>

      <ButtonLink href="/qr-generator" aria-label="Go to QR generator page">
        Download App
      </ButtonLink>
    </Card>
  );
}
