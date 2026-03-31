import type { Metadata } from "next";

import { SEO_KEYWORDS } from "@/lib/keywords";

export const SITE_NAME = "QuickQR";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://quickqr.app";
export const SITE_DESCRIPTION =
  "Create QR codes instantly for URL, text, WiFi, and more. Scan QR codes from images online and download PNG or SVG with QuickQR.";

export type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[] | string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = SEO_KEYWORDS,
}: PageMetadataInput): Metadata {
  const canonical = new URL(path, SITE_URL).toString();

  return {
    title,
    description,
    keywords: Array.from(keywords),
    alternates: {
      canonical,
    },
    category: "technology",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
