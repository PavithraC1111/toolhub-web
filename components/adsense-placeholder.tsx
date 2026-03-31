"use client";

import { useEffect } from "react";

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdSenseUnitProps = {
  slot?: string;
  className?: string;
  label?: string;
};

export function AdSensePlaceholder({
  slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME ?? "0000000000",
  className = "",
  label = "Google AdSense",
}: AdSenseUnitProps) {
  useEffect(() => {
    if (!adsenseClient) {
      return;
    }

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignore repeated push errors from remounts.
    }
  }, [slot]);

  if (!adsenseClient) {
    return (
      <aside
        className={[
          "flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-4 text-center",
          className,
        ].join(" ")}
        aria-label={`${label} placeholder`}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          {label} Placeholder (Set NEXT_PUBLIC_ADSENSE_CLIENT)
        </p>
      </aside>
    );
  }

  return (
    <aside
      className={[
        "overflow-hidden rounded-2xl border border-white/10 bg-quickqr-card/95 p-4",
        className,
      ].join(" ")}
      aria-label={label}
    >
      <ins
        key={slot}
        className="adsbygoogle block min-h-[100px] w-full"
        style={{ display: "block" }}
        data-ad-client={adsenseClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
