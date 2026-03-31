"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/analytics";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

type SecurityType = "WPA" | "WEP" | "nopass";

function escapeWifiValue(value: string) {
  return value.replace(/([\\;,:\"])/g, "\\$1");
}

function buildWifiQrValue(ssid: string, password: string, security: SecurityType) {
  const safeSsid = escapeWifiValue(ssid.trim());
  const safePassword = escapeWifiValue(password);
  const qrSecurity = security === "nopass" ? "nopass" : security;
  const passwordPart = security === "nopass" ? "" : `P:${safePassword};`;

  return `WIFI:T:${qrSecurity};S:${safeSsid};${passwordPart};`;
}

function downloadDataUrl(filename: string, dataUrl: string) {
  const anchor = document.createElement("a");
  anchor.href = dataUrl;
  anchor.download = filename;
  anchor.click();
}

export function WifiQrClient() {
  const prefersReducedMotion = useReducedMotion();
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState<SecurityType>("WPA");
  const [pngDataUrl, setPngDataUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedSsid = useMemo(() => ssid.trim(), [ssid]);
  const wifiValue = useMemo(() => {
    if (!trimmedSsid) {
      return "";
    }

    return buildWifiQrValue(trimmedSsid, password, security);
  }, [trimmedSsid, password, security]);

  useEffect(() => {
    const generateQr = async () => {
      if (!trimmedSsid) {
        setPngDataUrl("");
        setError("WiFi name is required.");
        return;
      }

      if (security !== "nopass" && !password) {
        setPngDataUrl("");
        setError("Enter a password or choose None for open networks.");
        return;
      }

      setIsGenerating(true);
      setError(null);

      try {
        const png = await QRCode.toDataURL(wifiValue, {
          width: 360,
          margin: 1,
          color: {
            dark: "#111111",
            light: "#ffffff",
          },
        });

        setPngDataUrl(png);
        trackEvent("wifi_qr_generate_success", { security });
      } catch {
        setPngDataUrl("");
        setError("Unable to generate WiFi QR code. Please check your details.");
        trackEvent("wifi_qr_generate_error", { hasSsid: Boolean(trimmedSsid) });
      } finally {
        setIsGenerating(false);
      }
    };

    void generateQr();
  }, [trimmedSsid, password, security, wifiValue]);

  const handleDownloadPng = () => {
    if (!pngDataUrl) {
      return;
    }

    downloadDataUrl("wifi-qr.png", pngDataUrl);
    trackEvent("wifi_qr_download_png", { security });
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
      >
        <Card className="mx-auto w-full max-w-3xl p-6 sm:p-7">
          <div className="space-y-2 border-b border-white/8 pb-5">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">Create WiFi QR code</h2>
            <p className="text-sm leading-7 text-zinc-400">
              Fill in your network details and the QR code will update instantly.
            </p>
          </div>

          <div className="mt-6 grid gap-6">
            <div className="space-y-2.5">
              <label htmlFor="wifi-ssid" className="block text-sm font-medium text-zinc-200">
                WiFi Name (SSID)
              </label>
              <Input
                id="wifi-ssid"
                value={ssid}
                onChange={(event) => setSsid(event.target.value)}
                placeholder="CafeGuestWiFi"
              />
              <p className="text-xs leading-6 text-zinc-500">
                Required. This is the network name users will join.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_220px]">
              <div className="space-y-2.5">
                <label htmlFor="wifi-password" className="block text-sm font-medium text-zinc-200">
                  Password
                </label>
                <Input
                  id="wifi-password"
                  type="text"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={security === "nopass" ? "No password needed" : "Enter WiFi password"}
                  disabled={security === "nopass"}
                />
              </div>

              <div className="space-y-2.5">
                <label htmlFor="wifi-security" className="block text-sm font-medium text-zinc-200">
                  Security Type
                </label>
                <select
                  id="wifi-security"
                  value={security}
                  onChange={(event) => setSecurity(event.target.value as SecurityType)}
                  className="h-12 w-full rounded-2xl border border-white/15 bg-quickqr-card px-4 text-sm text-white outline-none transition focus:border-quickqr-primary/80 focus:ring-2 focus:ring-quickqr-primary/30"
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">None</option>
                </select>
              </div>
            </div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { opacity: [0.96, 1, 0.98, 1] }}
              transition={{ duration: 0.55, ease: MOTION_EASE }}
              className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">WiFi QR Format</p>
              <p className="mt-2 break-all text-sm leading-7 text-zinc-300">
                {wifiValue || "WIFI:T:WPA;S:MyWifi;P:12345678;;"}
              </p>
            </motion.div>

            <div className="flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
              <Button
                variant="outline"
                onClick={handleDownloadPng}
                disabled={!pngDataUrl || isGenerating}
                pulse={Boolean(pngDataUrl) && !isGenerating}
              >
                Download PNG
              </Button>
              <p className="text-sm text-zinc-500">Scan this QR to connect instantly.</p>
            </div>

            {error ? <p className="text-sm text-red-300">{error}</p> : null}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE, delay: 0.08 }}
        className="xl:sticky xl:top-24"
      >
        <Card className="flex flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center sm:p-7">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Live Preview</p>
            <h3 className="text-xl font-semibold text-white">WiFi QR Preview</h3>
            <p className="text-sm leading-6 text-zinc-400">Scan this QR to connect instantly.</p>
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(187,134,252,0.12),transparent_70%)]" />

          <AnimatePresence mode="wait" initial={false}>
            {pngDataUrl ? (
              <motion.div
                key={pngDataUrl}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
                className="relative"
              >
                <Image
                  src={pngDataUrl}
                  alt="Generated WiFi QR code preview"
                  width={280}
                  height={280}
                  className="rounded-[1.75rem] bg-white p-4 shadow-[0_18px_40px_rgba(187,134,252,0.12)]"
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
                className="flex h-[280px] w-[280px] items-center justify-center rounded-[1.75rem] border border-dashed border-white/20 px-6 text-center text-sm text-zinc-500"
              >
                Enter your WiFi name to generate a QR code.
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
    </div>
  );
}
