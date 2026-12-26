import { LiveDemo, Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "luxury-real-estate-portal",
    title: "Real Estate — Property Discovery & Lead Portal",
    client: "Real Estate Partner",
    category: "Real Estate",
    industry: "Real Estate & Architecture",
    summary:
      "Modern property listing and residential showcase platform with advanced location/budget filtering, high-resolution galleries, and instant site-visit enquiry capture.",
    challenge:
      "Static property brochures failed to engage remote buyers and lacked structured lead qualification.",
    solution:
      "Built a fast, mobile-first Next.js property portal with interactive project cards, floorplan highlights, and direct enquiry forms.",
    results: [
      "47% increase in qualified site-visit enquiries",
      "Sub-second mobile page loads",
      "Clean, SEO-friendly property category pages",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    featured: true,
    year: 2025,
    accentColor: "#f59e0b",
  },
  {
    slug: "enterprise-crm-admin-portal",
    title: "Business CRM & Role-Based Admin Dashboard",
    client: "Enterprise SaaS Client",
    category: "SaaS & CRM",
    industry: "SaaS & Technology",
    summary:
      "Secure, role-based web portal featuring streamlined authentication, task/lead tracking, and real-time operational analytics.",
    challenge:
      "Teams were managing leads and daily tasks across disconnected spreadsheets with no centralized access control.",
    solution:
      "Engineered a clean, responsive dashboard with secure login flows, role-based views, and REST API readiness.",
    results: [
      "60% faster daily workflow management",
      "100/100 Lighthouse Accessibility score",
      "Modular architecture ready for MySQL & Node.js",
    ],
    techStack: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js"],
    featured: true,
    year: 2025,
    accentColor: "#38bdf8",
  },
  {
    slug: "fine-dining-restaurant-website",
    title: "Restaurant & Hospitality — Menu & Table Booking",
    client: "Hospitality & Dining",
    category: "Hospitality & Food",
    industry: "E-Commerce & D2C Brands",
    summary:
      "Appetizing, mobile-first restaurant website featuring interactive digital menus, chef specials, gallery showcases, and instant table reservation requests.",
    challenge:
      "Customers struggled with PDF menus on mobile and had no quick way to book tables online.",
    solution:
      "Designed a fast, visual-first web experience with categorized digital menus, location maps, and instant reservation forms.",
    results: [
      "52% increase in direct table reservation enquiries",
      "Zero PDF downloads required on mobile",
      "98/100 mobile performance score",
    ],
    techStack: ["HTML5", "CSS3", "Next.js", "Tailwind CSS", "Motion"],
    featured: true,
    year: 2025,
    accentColor: "#10b981",
  },
  {
    slug: "ethnic-saree-ecommerce-storefront",
    title: "Saree & Ethnic Wear — D2C E-Commerce Storefront",
    client: "Ethnic Fashion Brand",
    category: "E-Commerce & D2C",
    industry: "E-Commerce & D2C Brands",
    summary:
      "Editorial D2C saree and ethnic wear storefront with fabric/occasion filtering, high-clarity product showcases, and smooth enquiry/checkout flows.",
    challenge:
      "Heavy template themes caused slow image loading and high mobile bounce rates.",
    solution:
      "Built a lightweight, AVIF/WebP-optimized storefront with instant category filtering and mobile-first product cards.",
    results: [
      "34% lift in mobile product enquiries",
      "28% lower bounce rate on collection pages",
      "Fast, SEO-optimized category structure",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PHP / Node.js"],
    featured: false,
    year: 2025,
    accentColor: "#a855f7",
  },
  {
    slug: "event-management-wedding-portal",
    title: "Event & Wedding Planning — Showcase & Booking Portal",
    client: "Event Management Studio",
    category: "Events & Hospitality",
    industry: "E-Commerce & D2C Brands",
    summary:
      "Visual-first event planning and wedding management website featuring curated service packages, event galleries, and instant consultation enquiries.",
    challenge:
      "Prospective clients needed a clear way to browse event themes, decor galleries, and request custom event quotes on mobile.",
    solution:
      "Built a responsive Next.js showcase with smooth GSAP transitions, categorized event services, and Netlify Forms lead capture.",
    results: [
      "45% increase in event booking enquiries",
      "Fast-loading gallery experience on mobile",
      "Structured local SEO for event services",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Netlify"],
    featured: false,
    year: 2025,
    accentColor: "#ec4899",
  },
  {
    slug: "tech-agency-digital-solutions",
    title: "IT Solutions & Digital Agency — Corporate Platform",
    client: "Tech & Digital Agency",
    category: "SaaS & Agency",
    industry: "SaaS & Technology",
    summary:
      "High-conversion corporate website for a technology agency showcasing web, mobile app, and cloud services with interactive UI and fast edge delivery.",
    challenge:
      "Needed a modern, authoritative web presence to communicate full-stack engineering capabilities and capture B2B leads.",
    solution:
      "Engineered a TypeScript + Next.js App Router platform with service-specific landing pages, motion choreography, and quote request flows.",
    results: [
      "98/100 Lighthouse Performance score",
      "38% lift in qualified B2B project enquiries",
      "Zero-downtime Netlify CI/CD deployments",
    ],
    techStack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Motion"],
    featured: false,
    year: 2025,
    accentColor: "#06b6d4",
  },
  {
    slug: "maritime-logistics-industry-portal",
    title: "Maritime & Shipping — Industry News & Portal",
    client: "Maritime Sector",
    category: "Maritime & Logistics",
    industry: "SaaS & Technology",
    summary:
      "Dedicated maritime and shipping industry portal featuring structured editorial content, sector updates, and clean, accessible reading layouts.",
    challenge:
      "Industry professionals needed fast access to maritime updates and resources on low-bandwidth connections at sea and in ports.",
    solution:
      "Built a lightweight, server-rendered Next.js content platform with optimized typography, fast navigation, and SEO-friendly article URLs.",
    results: [
      "Sub-second article load times globally",
      "3x growth in organic search impressions",
      "Clean, distraction-free mobile reading experience",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Netlify"],
    featured: false,
    year: 2025,
    accentColor: "#3b82f6",
  },
];

export const liveDemos: LiveDemo[] = [
  {
    id: "demo-3d-hero",
    title: "Interactive 3D Geometry & Shader Lab",
    category: "Three.js / R3F",
    description:
      "Real-time procedural mesh with mouse-reactive lighting, reduced-motion awareness, and automatic static fallback.",
    techStack: ["Three.js", "React Three Fiber", "Drei", "TypeScript"],
    previewUrl: "/#hero-3d",
    status: "Interactive",
    highlights: [
      "60fps WebGL rendering with DPR clamping",
      "Automatic static fallback when WebGL is unavailable",
      "Zero blocking on initial SSR HTML paint",
    ],
  },
  {
    id: "demo-quote-estimator",
    title: "Interactive Project Quote Estimator",
    category: "Conversion UX",
    description:
      "Multi-field project scoping & quote request experience connected directly to Netlify Forms with honeypot spam protection.",
    techStack: ["Next.js", "TypeScript", "Netlify Forms", "Motion"],
    previewUrl: "/get-a-quote",
    status: "Interactive",
    highlights: [
      "Client-side validation & accessible error states",
      "Honeypot spam protection & loading states",
      "Redirect to dedicated Thank You confirmation",
    ],
  },
  {
    id: "demo-gsap-scroll",
    title: "GSAP ScrollTrigger & Motion Choreography",
    category: "Motion Design",
    description:
      "Hardware-accelerated scroll reveals and staggered card entrances that respect prefers-reduced-motion.",
    techStack: ["GSAP", "ScrollTrigger", "Motion", "Tailwind CSS"],
    previewUrl: "/services",
    status: "Sandbox",
    highlights: [
      "GPU-composited transform & opacity animations",
      "Automatic disablement for reduced-motion users",
      "Clean unmount cleanup with gsap.context()",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

