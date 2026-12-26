import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data";

export default function robots(): MetadataRoute.Robots {
  // Prevent indexing on Netlify deploy previews or branch deploys
  const netlifyContext = process.env.CONTEXT;
  const isPreview =
    netlifyContext === "deploy-preview" || netlifyContext === "branch-deploy";

  if (isPreview) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/thank-you"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

