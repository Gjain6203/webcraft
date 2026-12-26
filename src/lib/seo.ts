import type { Metadata } from "next";
import { SITE_URL, companyInfo } from "@/data";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}

export function getCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
  publishedTime,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = getCanonicalUrl(path);

  return {
    title,
    description,
    keywords: [
      "Webcraft05",
      "Webcraft05 Jaipur",
      "web development company in Jaipur",
      "Next.js development",
      "React.js agency",
      "Three.js 3D websites",
      "Hospital website development",
      "Doctor website design",
      "School CRM software",
      "Transport SaaS platform",
      "Flutter app development",
      "Custom website development",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: companyInfo.name,
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

