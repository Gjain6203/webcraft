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
  image = "/images/hero/hero-digital-experience.webp",
}: BuildMetadataOptions & { image?: string }): Metadata {
  const url = getCanonicalUrl(path);
  const cleanTitle = title.replace(/\s*\|\s*(Webcraft05|Webcraft\.in)(\s*Products)?$/i, "").trim();
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: cleanTitle,
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: `${cleanTitle} | ${companyInfo.name}`,
      description,
      url,
      siteName: companyInfo.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: cleanTitle,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | ${companyInfo.name}`,
      description,
      images: [ogImageUrl],
    },
  };
}

