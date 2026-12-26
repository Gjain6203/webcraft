import { CompanyInfo, ContactInfo, NavItem } from "@/types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://webcraft05.netlify.app";

export const companyInfo: CompanyInfo = {
  name: "Webcraft05",
  legalName: "Webcraft05 Digital Solutions",
  tagline: "Engineering High-Conversion Web Experiences & Scalable Digital Products",
  description:
    "Webcraft05 is a modern web engineering studio specializing in Next.js, TypeScript, interactive 3D experiences, and high-performance full-stack applications for ambitious brands.",
  domain: "https://webcraft05.netlify.app",
  foundedYear: 2021,
  stats: [
    { label: "Projects Delivered", value: "50+" },
    { label: "Client Retention", value: "96%" },
    { label: "Avg. Lighthouse Score", value: "98/100" },
  ],
  values: [
    {
      title: "Performance First",
      description:
        "Every millisecond matters. We engineer sub-second page loads, optimized bundles, and Core Web Vitals that convert.",
    },
    {
      title: "Design-Led Engineering",
      description:
        "We bridge the gap between studio-grade aesthetics, fluid motion, and rock-solid TypeScript architecture.",
    },
    {
      title: "Future-Ready Architecture",
      description:
        "Clean, modular codebases built to scale seamlessly from static edge deployments to full REST APIs and microservices.",
    },
    {
      title: "Transparent Delivery",
      description:
        "Weekly sprints, live preview deployments, and clear communication from discovery to launch.",
    },
  ],
};

export const techStackCategories = [
  {
    category: "Frontend & Modern 3D Web",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Three.js & 3D Websites",
      "GSAP & Motion",
    ],
  },
  {
    category: "Backend & Mobile App Development",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "MySQL",
      "Flutter",
      "REST APIs",
    ],
  },
  {
    category: "Version Control & Cloud Hosting",
    items: [
      "Git",
      "GitHub",
      "Netlify",
      "Hostinger",
      "cPanel",
      "SSL & Custom Domains",
    ],
  },
];

export const contactInfo: ContactInfo = {
  email: "jaingau6203@gmail.com",
  phone: "",
  whatsapp: "",
  address: "Jaipur",
  city: "Jaipur, Rajasthan",
  country: "India",
  workingHours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  socials: {
    instagram: "https://www.instagram.com/webcraft05/",
  },
};

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services", description: "Custom web, 3D, and full-stack solutions" },
  { label: "Industries", href: "/industries", description: "Tailored digital platforms by sector" },
  { label: "Portfolio", href: "/portfolio", description: "Selected case studies & outcomes" },
  { label: "Blog", href: "/blog", description: "Engineering insights & guides" },
  { label: "About", href: "/about", description: "Our studio, process & team" },
  { label: "Contact", href: "/contact", description: "Get in touch with our team" },
];

export const footerNav = {
  services: [
    { label: "Next.js Web Development", href: "/services/nextjs-web-development" },
    { label: "Interactive 3D & WebGL", href: "/services/interactive-3d-webgl" },
    { label: "UI/UX & Motion Design", href: "/services/ui-ux-motion-design" },
    { label: "E-Commerce Platforms", href: "/services/ecommerce-platforms" },
    { label: "Full-Stack APIs", href: "/services/full-stack-apis" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  engage: [
    { label: "Get a Quote", href: "/get-a-quote" },
    { label: "Project Estimator", href: "/project-estimator" },
    { label: "Free Website Audit", href: "/free-website-audit" },
    { label: "Free Consultation", href: "/consultation" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ],
};

