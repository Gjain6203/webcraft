import { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    tagline: "Product-led marketing sites and interactive web apps that drive signups.",
    description:
      "We help B2B and B2C SaaS companies communicate complex value propositions through interactive product demos, crisp documentation portals, and high-converting landing pages.",
    challenges: [
      "Explaining technical products clearly to non-technical buyers",
      "Slow marketing sites hurting paid acquisition ROI",
      "Disconnected blog, docs, and product experiences",
    ],
    solutions: [
      "Interactive 3D & live sandbox product walkthroughs",
      "Sub-second Next.js marketing pages with A/B-ready sections",
      "Unified SEO-first content architecture",
    ],
    metrics: [
      { label: "Avg. Demo Signup Lift", value: "+42%" },
      { label: "Page Load Time", value: "< 0.8s" },
    ],
    featured: true,
  },
  {
    slug: "fintech-banking",
    name: "FinTech & Financial Services",
    tagline: "Trust-first digital experiences with enterprise-grade security and clarity.",
    description:
      "Financial products demand precision, accessibility, and speed. We build compliant, high-trust web platforms, calculators, and onboarding flows.",
    challenges: [
      "Building immediate user trust and regulatory clarity",
      "Complex multi-step onboarding and quote calculators",
      "Strict security headers and data privacy standards",
    ],
    solutions: [
      "Clean, accessible UI with real-time form validation",
      "Interactive ROI & loan calculators",
      "Hardened CSP, HSTS, and edge-cached delivery",
    ],
    metrics: [
      { label: "Form Completion", value: "+38%" },
      { label: "Accessibility Score", value: "100/100" },
    ],
    featured: true,
  },
  {
    slug: "ecommerce-d2c",
    name: "E-Commerce & D2C Brands",
    tagline: "Editorial storefronts and 3D product showcases that elevate brand equity.",
    description:
      "Modern D2C brands need more than a generic template. We craft bespoke, fast-loading storefronts with rich motion and 3D product inspection.",
    challenges: [
      "High mobile bounce rates on heavy template themes",
      "Low differentiation in crowded marketplaces",
      "Poor organic search visibility for product categories",
    ],
    solutions: [
      "Headless Next.js storefronts with AVIF/WebP media",
      "Interactive 3D product viewers with WebGL fallbacks",
      "Programmatic SEO category & product landing pages",
    ],
    metrics: [
      { label: "Mobile Conversion", value: "+31%" },
      { label: "Bounce Rate Drop", value: "-27%" },
    ],
    featured: true,
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare & MedTech",
    tagline: "Accessible, patient-centric portals and appointment booking experiences.",
    description:
      "We design calm, intuitive digital experiences for clinics, telehealth startups, and wellness brands—prioritizing readability and mobile usability.",
    challenges: [
      "Confusing appointment booking and consultation flows",
      "Poor mobile accessibility for diverse age groups",
      "Low local search visibility",
    ],
    solutions: [
      "Streamlined consultation & enquiry forms",
      "WCAG AA contrast and reduced-motion support",
      "Local SEO & structured data implementation",
    ],
    metrics: [
      { label: "Booking Inquiries", value: "+54%" },
      { label: "Mobile Usability", value: "99/100" },
    ],
    featured: false,
  },
  {
    slug: "real-estate-architecture",
    name: "Real Estate & Architecture",
    tagline: "Spatial 3D showcases and high-resolution property portals.",
    description:
      "Showcase properties and architectural projects with interactive 3D floorplans, smooth GSAP galleries, and instant lead capture.",
    challenges: [
      "Heavy image galleries causing slow mobile loads",
      "Static brochures failing to engage remote buyers",
      "Unqualified lead submissions",
    ],
    solutions: [
      "Lazy-loaded 3D & high-res AVIF galleries",
      "Interactive unit & floorplan explorers",
      "Qualified quote & site-visit request forms",
    ],
    metrics: [
      { label: "Qualified Leads", value: "+47%" },
      { label: "Avg. Session Time", value: "3m 40s" },
    ],
    featured: false,
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

