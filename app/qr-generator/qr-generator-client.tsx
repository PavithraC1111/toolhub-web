"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

function downloadDataUrl(filename: string, dataUrl: string) {
  const anchor = document.createElement("a");
  anchor.href = dataUrl;
  anchor.download = filename;
  anchor.click();
}

function downloadTextFile(filename: string, text: string, mimeType: string) {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function QrGeneratorClient() {
  const [value, setValue] = useState("https://quickqr.app");
  const [pngDataUrl, setPngDataUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedValue = useMemo(() => value.trim(), [value]);

  useEffect(() => {
    const generateQr = async () => {
      if (!trimmedValue) {
        setPngDataUrl("");
        setSvgMarkup("");
        setError(null);
        return;
      }

      setIsGenerating(true);
      setError(null);

      try {
        const [png, svg] = await Promise.all([
          QRCode.toDataURL(trimmedValue, {
            width: 320,
            margin: 1,
            color: {
              dark: "#111111",
              light: "#ffffff",
            },
          }),
          QRCode.toString(trimmedValue, {
            type: "svg",
            margin: 1,
            color: {
              dark: "#111111",
              light: "#ffffff",
            },
          }),
        ]);

        setPngDataUrl(png);
        setSvgMarkup(svg);
        trackEvent("qr_generate_success", { hasValue: true });
      } catch {
        setError("Unable to generate QR code. Please try another value.");
        trackEvent("qr_generate_error", { hasValue: Boolean(trimmedValue) });
      } finally {
        setIsGenerating(false);
      }
    };

    void generateQr();
  }, [trimmedValue]);

  const handleCopy = async () => {
    if (!trimmedValue) {
      return;
    }

    try {
      await navigator.clipboard.writeText(trimmedValue);
      trackEvent("qr_copy_text", { valueLength: trimmedValue.length });
    } catch {
      setError("Clipboard permission is blocked. Copy manually from the input.");
      trackEvent("qr_copy_text_error");
    }
  };

  const handleDownloadPng = () => {
    if (!pngDataUrl) {
      return;
    }

    downloadDataUrl("quickqr-code.png", pngDataUrl);
    trackEvent("qr_download_png");
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) {
      return;
    }

    downloadTextFile("quickqr-code.svg", svgMarkup, "image/svg+xml");
    trackEvent("qr_download_svg");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <Card>
        <h2 className="text-xl font-semibold text-white">Create QR code</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          Add any text or URL and download your QR code instantly.
        </p>

        <label htmlFor="qr-input" className="mt-5 block text-sm font-medium text-zinc-200">
          Text or URL
        </label>
        <Input
          id="qr-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://example.com"
          className="mt-2"
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Button
            variant="outline"
            onClick={handleDownloadPng}
            disabled={!pngDataUrl || isGenerating}
            pulse={Boolean(pngDataUrl) && !isGenerating}
          >
            Download PNG
          </Button>
          <Button
            variant="outline"
            onClick={handleDownloadSvg}
            disabled={!svgMarkup || isGenerating}
            pulse={Boolean(svgMarkup) && !isGenerating}
          >
            Download SVG
          </Button>
          <Button variant="ghost" onClick={handleCopy} disabled={!trimmedValue}>
            Copy text
          </Button>
        </div>

        {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
      </Card>

      <Card className="flex flex-col items-center justify-center gap-4">
        <h3 className="text-lg font-medium text-white">Live Preview</h3>
        <AnimatePresence mode="wait" initial={false}>
          {pngDataUrl ? (
            <motion.div
              key={pngDataUrl}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
            >
              <Image
                src={pngDataUrl}
                alt="Generated QR code preview"
                width={260}
                height={260}
                className="rounded-2xl bg-white p-3 shadow-[0_18px_40px_rgba(187,134,252,0.12)]"
                loading="lazy"
                unoptimized
              />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
              className="flex h-[260px] w-[260px] items-center justify-center rounded-2xl border border-dashed border-white/20 text-sm text-zinc-500"
            >
              Enter a value to generate
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
