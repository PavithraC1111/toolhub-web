"use client";

import { AnimatePresence, motion } from "framer-motion";
import jsQR from "jsqr";
import { useState } from "react";

import { Button, getButtonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trackEvent } from "@/lib/analytics";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

function isUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function decodeQrFromFile(file: File): Promise<string | null> {
  const imageDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = imageDataUrl;
  });

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }

  canvas.width = image.width;
  canvas.height = image.height;
  context.drawImage(image, 0, 0);

  const imageData = context.getImageData(0, 0, image.width, image.height);
  const result = jsQR(imageData.data, imageData.width, imageData.height, {
    inversionAttempts: "attemptBoth",
  });

  return result?.data ?? null;
}

export function QrScannerClient() {
  const [result, setResult] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setIsScanning(true);
    setError(null);

    try {
      const decodedResult = await decodeQrFromFile(file);
      if (!decodedResult) {
        setResult("");
        setError("No readable QR code found in this image.");
        trackEvent("qr_scan_no_result");
        return;
      }

      setResult(decodedResult);
      trackEvent("qr_scan_success", { isUrl: isUrl(decodedResult) });
    } catch {
      setResult("");
      setError("Unable to scan this image. Try a clearer screenshot.");
      trackEvent("qr_scan_error");
    } finally {
      setIsScanning(false);
      event.target.value = "";
    }
  };

  const handleCopy = async () => {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(result);
      trackEvent("qr_scan_copy_result", { valueLength: result.length });
    } catch {
      setError("Clipboard access failed. Copy the text manually.");
      trackEvent("qr_scan_copy_error");
    }
  };

  const handleOpenLink = () => {
    trackEvent("qr_scan_open_link");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <Card>
        <h2 className="text-xl font-semibold text-white">Scan QR from image</h2>
        <p className="mt-2 text-sm leading-7 text-zinc-400">
          Upload a screenshot or image to detect QR content instantly.
        </p>

        <label
          htmlFor="qr-image-upload"
          className="mt-5 flex h-28 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-4 text-center text-sm text-zinc-300 transition-colors duration-300 ease-in-out hover:border-quickqr-primary/60"
        >
          {isScanning ? "Scanning image..." : "Upload image (PNG, JPG, WEBP)"}
        </label>
        <input
          id="qr-image-upload"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleImageUpload}
          className="sr-only"
        />

        {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
      </Card>

      <Card>
        <h3 className="text-lg font-medium text-white">Scan Result</h3>

        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <motion.div
              key={result}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
            >
              <p className="mt-3 break-all rounded-2xl bg-black/30 p-4 text-sm leading-7 text-zinc-200">
                {result}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button variant="outline" onClick={handleCopy}>
                  Copy
                </Button>
                {isUrl(result) ? (
                  <a
                    href={result}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={handleOpenLink}
                    className={getButtonClasses({ variant: "primary" })}
                  >
                    Open link
                  </a>
                ) : null}
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
              className="mt-3 text-sm text-zinc-500"
            >
              Upload an image to decode its QR content.
            </motion.p>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
