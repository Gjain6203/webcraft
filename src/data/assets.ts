export interface AssetSpec {
  id: string;
  category: "hero" | "service" | "industry" | "blog" | "video";
  filename: string;
  dimensions: string;
  status: "Local Fallback" | "Pending Generation";
  prompt: string;
}

export const assetManifest: AssetSpec[] = [
  {
    id: "hero-digital-experience",
    category: "hero",
    filename: "/images/hero/hero-digital-experience.webp",
    dimensions: "1920x1440",
    status: "Pending Generation",
    prompt:
      "Premium photorealistic 3D digital design studio composition, futuristic floating laptop, mobile smartphone and interactive business dashboard screens, realistic glass materials, brushed metal, dark midnight navy environment, sophisticated amber-orange lighting with subtle cyan highlights, cinematic studio lighting, no text, no logos, no watermark.",
  },
  {
    id: "website-development",
    category: "service",
    filename: "/images/services/website-development.webp",
    dimensions: "1200x900",
    status: "Pending Generation",
    prompt:
      "High-end desktop and mobile website interfaces displayed on realistic devices, premium creative design workspace, clean editorial web layouts, midnight navy and warm neutral palette.",
  },
  {
    id: "interactive-3d",
    category: "service",
    filename: "/images/services/interactive-3d.webp",
    dimensions: "1200x900",
    status: "Pending Generation",
    prompt:
      "Immersive interactive 3D website experience featuring a futuristic architectural model and floating web interface, dark navy and amber accents, high-end WebGL presentation.",
  },
  {
    id: "crm-erp",
    category: "service",
    filename: "/images/services/crm-erp.webp",
    dimensions: "1200x900",
    status: "Pending Generation",
    prompt:
      "Professional enterprise CRM and ERP software concept with a realistic desktop dashboard showing business analytics, sales pipeline, team management, and reports, no private information.",
  },
  {
    id: "webcraft-showreel",
    category: "video",
    filename: "/videos/showreel/webcraft-showreel.mp4",
    dimensions: "1920x1080 (16:9)",
    status: "Pending Generation",
    prompt:
      "Cinematic digital agency showreel beginning with a dark premium studio environment, smooth camera movement toward floating website interfaces, interactive 3D architectural experience, CRM dashboard, e-commerce storefront and mobile app devices, silent.",
  },
];

