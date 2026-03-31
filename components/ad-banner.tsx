"use client";

import { useEffect, useRef, useState } from "react";

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdBannerProps = {
  slot?: string;
  className?: string;
  label?: string;
};

export function AdBanner({
  slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME ?? "0000000000",
  className = "",
  label = "Google AdSense",
}: AdBannerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || !adsenseClient) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "160px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!adsenseClient || !isVisible) {
      return;
    }

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ignore repeated push errors from remounts.
    }
  }, [isVisible, slot]);

  if (!adsenseClient) {
    return (
      <aside
        className={[
          "mt-5 flex min-h-[120px] items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-4 text-center",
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
      ref={containerRef}
      className={[
        "mt-5 overflow-hidden rounded-2xl border border-white/10 bg-quickqr-card/95 p-4",
        className,
      ].join(" ")}
      aria-label={label}
    >
      {isVisible ? (
        <ins
          key={slot}
          className="adsbygoogle block min-h-[120px] w-full"
          style={{ display: "block" }}
          data-ad-client={adsenseClient}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="min-h-[120px] w-full rounded-xl bg-white/[0.02]" />
      )}
    </aside>
  );
}
