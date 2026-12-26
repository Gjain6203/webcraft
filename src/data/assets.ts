export const HERO_ASSETS = {
  image: "/images/hero/hero-digital-experience.webp",
  alt: "Webcraft05 digital design studio composition with laptop, mobile and dashboard interfaces",
  video: "/videos/webcraft-showreel.mp4",
};

export const SHOWCASE_VIDEOS = {
  interactive3d: {
    video: "/videos/interactive-3d-website.mp4",
    poster: "/images/services/interactive-3d.webp",
    alt: "Interactive 3D architectural WebGL website showcase",
  },
  crmSaas: {
    video: "/videos/crm-saas-showcase.mp4",
    poster: "/images/services/crm-erp.webp",
    alt: "Enterprise CRM, ERP and SaaS software showcase",
  },
};

export const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "nextjs-web-development": {
    src: "/images/services/website-development.webp",
    alt: "Next.js and React web development on desktop and mobile devices",
  },
  "custom-website-development": {
    src: "/images/services/website-development.webp",
    alt: "Custom website design and development",
  },
  "interactive-3d-webgl": {
    src: "/images/services/interactive-3d.webp",
    alt: "Interactive 3D WebGL website experience",
  },
  "ui-ux-motion-design": {
    src: "/images/services/ui-ux-design.webp",
    alt: "UI/UX design system and motion prototypes",
  },
  "ecommerce-platforms": {
    src: "/images/services/ecommerce-development.webp",
    alt: "High-conversion e-commerce storefront on desktop and mobile",
  },
  "full-stack-apis": {
    src: "/images/services/crm-erp.webp",
    alt: "Full-stack REST API and enterprise software architecture",
  },
  "performance-seo-audits": {
    src: "/images/services/technical-seo.webp",
    alt: "Technical SEO and Core Web Vitals performance analytics",
  },
  "hospital-website-development": {
    src: "/images/industries/industry-healthcare.webp",
    alt: "Hospital website development and patient portal",
  },
  "doctor-website-development": {
    src: "/images/industries/industry-healthcare.webp",
    alt: "Doctor and clinic website design",
  },
  "school-crm-software": {
    src: "/images/industries/industry-education.webp",
    alt: "School CRM and education management software",
  },
  "task-management-software": {
    src: "/images/services/crm-erp.webp",
    alt: "Task management and team productivity software",
  },
  "transport-saas-platform": {
    src: "/images/industries/industry-logistics.webp",
    alt: "Transport and logistics SaaS platform",
  },
  "mobile-app-development": {
    src: "/images/services/mobile-app-development.webp",
    alt: "Cross-platform mobile app development on smartphones",
  },
};

export const INDUSTRY_IMAGES: Record<string, { src: string; alt: string }> = {
  "saas-technology": {
    src: "/images/industries/industry-saas-startups.webp",
    alt: "SaaS and technology startups",
  },
  "fintech-banking": {
    src: "/images/services/crm-erp.webp",
    alt: "FinTech and financial services platforms",
  },
  "ecommerce-d2c": {
    src: "/images/industries/industry-ecommerce.webp",
    alt: "E-Commerce and D2C brands",
  },
  "healthcare-wellness": {
    src: "/images/industries/industry-healthcare.webp",
    alt: "Healthcare and MedTech digital solutions",
  },
  "real-estate-architecture": {
    src: "/images/industries/industry-real-estate.webp",
    alt: "Real estate and architecture portals",
  },
};

export const ADDITIONAL_INDUSTRY_SHOWCASE = [
  {
    name: "Education",
    src: "/images/industries/industry-education.webp",
    alt: "Education and School CRM solutions",
    href: "/services/school-crm-software",
    desc: "School CRMs, admissions pipelines, and student portals.",
  },
  {
    name: "Transport & Logistics",
    src: "/images/industries/industry-logistics.webp",
    alt: "Transport and logistics SaaS",
    href: "/services/transport-saas-platform",
    desc: "Fleet dispatch, LR/Bilty, and GST billing software.",
  },
  {
    name: "Jewellery",
    src: "/images/industries/industry-jewellery.webp",
    alt: "Luxury jewellery e-commerce websites",
    href: "/services/ecommerce-platforms",
    desc: "High-trust editorial storefronts for jewellery brands.",
  },
  {
    name: "Hospitality",
    src: "/images/industries/industry-hospitality.webp",
    alt: "Hospitality and restaurant websites",
    href: "/portfolio/fine-dining-restaurant-website",
    desc: "Digital menus, table reservations, and hotel portals.",
  },
  {
    name: "Manufacturing",
    src: "/images/industries/industry-manufacturing.webp",
    alt: "Manufacturing ERP and B2B portals",
    href: "/services/full-stack-apis",
    desc: "B2B ordering, inventory, and custom ERP workflows.",
  },
];

export const BLOG_IMAGES: Record<string, { src: string; alt: string }> = {
  "why-nextjs-app-router-wins-for-seo-and-speed": {
    src: "/images/blog/blog-nextjs-seo.webp",
    alt: "Next.js App Router SEO and Core Web Vitals",
  },
  "optimizing-threejs-for-mobile-web": {
    src: "/images/blog/blog-threejs-mobile.webp",
    alt: "Optimizing Three.js and React Three Fiber for mobile",
  },
  "scaling-from-netlify-forms-to-custom-rest-apis": {
    src: "/images/blog/blog-netlify-rest-api.webp",
    alt: "Scaling from Netlify Forms to custom REST APIs",
  },
  "ai-powered-websites-and-automation-for-businesses-2026": {
    src: "/images/blog/blog-ai-automation.webp",
    alt: "AI-powered websites and business automation",
  },
  "hospital-and-doctor-website-design-patient-bookings": {
    src: "/images/blog/blog-healthcare-websites.webp",
    alt: "Hospital and doctor website design",
  },
  "why-schools-need-custom-school-crm-software": {
    src: "/images/blog/blog-school-crm.webp",
    alt: "Custom School CRM software",
  },
  "transport-saas-digitizing-fleet-dispatch-and-billing": {
    src: "/images/blog/blog-transport-saas.webp",
    alt: "Transport and logistics SaaS",
  },
  "flutter-vs-react-native-mobile-app-development-2026": {
    src: "/images/blog/blog-flutter-react-native.webp",
    alt: "Flutter vs React Native mobile app development",
  },
  "custom-software-3d-websites-digital-growth-guide-2027": {
    src: "/images/blog/blog-digital-growth-2027.webp",
    alt: "Custom software and 3D websites digital growth guide 2027",
  },
};

export function getServiceImage(slug: string) {
  return (
    SERVICE_IMAGES[slug] ?? {
      src: "/images/services/website-development.webp",
      alt: "Webcraft05 digital service",
    }
  );
}

export function getIndustryImage(slug: string) {
  return (
    INDUSTRY_IMAGES[slug] ?? {
      src: "/images/industries/industry-saas-startups.webp",
      alt: "Webcraft05 industry solution",
    }
  );
}

export function getBlogImage(slug: string) {
  return (
    BLOG_IMAGES[slug] ?? {
      src: "/images/blog/blog-digital-growth-2027.webp",
      alt: "Webcraft05 engineering article",
    }
  );
}

export const PORTFOLIO_IMAGES: Record<string, { src: string; alt: string }> = {
  "luxury-real-estate-portal": {
    src: "/images/portfolio/real-estate-portal.jpg",
    alt: "Real Estate Portal concept preview on desktop and mobile",
  },
  "enterprise-crm-admin-portal": {
    src: "/images/portfolio/enterprise-crm.jpg",
    alt: "Business CRM & Admin Dashboard concept preview",
  },
  "fine-dining-restaurant-website": {
    src: "/images/portfolio/restaurant-website.jpg",
    alt: "Fine Dining Restaurant Website concept preview",
  },
  "ethnic-saree-ecommerce-storefront": {
    src: "/images/portfolio/saree-ecommerce.jpg",
    alt: "Saree & Ethnic Wear E-Commerce Storefront concept preview",
  },
  "event-management-wedding-portal": {
    src: "/images/portfolio/event-management.jpg",
    alt: "Event & Wedding Planning Portal concept preview",
  },
  "tech-agency-digital-solutions": {
    src: "/images/services/website-development.webp",
    alt: "IT Solutions & Digital Agency Platform concept preview",
  },
  "maritime-logistics-industry-portal": {
    src: "/images/portfolio/maritime-logistics.jpg",
    alt: "Maritime & Shipping Industry Portal concept preview",
  },
};

export const PRODUCT_IMAGES: Record<string, { src: string; alt: string }> = {
  fleetpro: {
    src: "/images/industries/industry-logistics.webp",
    alt: "FleetPro Transport Management Software concept preview",
  },
  "school-crm": {
    src: "/images/industries/industry-education.webp",
    alt: "School CRM & ERP concept preview",
  },
  "employee-tracker": {
    src: "/images/products/employee-tracker.jpg",
    alt: "Employee Time Tracking Software dashboard concept preview",
  },
  "task-management": {
    src: "/images/products/task-management.jpg",
    alt: "Task Management System Kanban dashboard concept preview",
  },
  "real-estate-crm": {
    src: "/images/portfolio/real-estate-portal.jpg",
    alt: "Real Estate CRM concept preview",
  },
  "billing-software": {
    src: "/images/products/billing-software.jpg",
    alt: "Billing & Invoice Management Software dashboard concept preview",
  },
};

export function getPortfolioImage(slug: string) {
  return (
    PORTFOLIO_IMAGES[slug] ?? {
      src: "/images/services/website-development.webp",
      alt: "Webcraft05 portfolio concept preview",
    }
  );
}

export function getProductImage(slug: string) {
  return (
    PRODUCT_IMAGES[slug] ?? {
      src: "/images/services/crm-erp.webp",
      alt: "Webcraft05 software product concept preview",
    }
  );
}
