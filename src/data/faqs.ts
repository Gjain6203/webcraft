import { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    category: "General",
    question: "What services does Webcraft.in specialize in?",
    answer:
      "We specialize in high-performance Next.js & TypeScript web development, interactive 3D/WebGL experiences (Three.js & React Three Fiber), conversion-focused UI/UX & motion design (GSAP & Motion), headless e-commerce, and scalable Node.js/MySQL backends.",
  },
  {
    id: "faq-2",
    category: "Pricing & Timeline",
    question: "How long does it take to build a custom website?",
    answer:
      "A typical marketing site or landing page takes 2–4 weeks. Full-featured Next.js web applications with custom 3D visuals or e-commerce integrations typically take 4–8 weeks.",
  },
  {
    id: "faq-3",
    category: "Technology",
    question: "Why do you recommend Next.js and Netlify for Phase 1?",
    answer:
      "Next.js App Router delivers server-rendered SEO, instant page transitions, and strict TypeScript safety. Deploying on Netlify gives you global CDN edge caching, automatic GitHub preview deployments, and built-in Netlify Forms without managing servers.",
  },
  {
    id: "faq-4",
    category: "Technology",
    question: "Can we add a custom backend, CMS, or MySQL database later?",
    answer:
      "Yes. Our frontend architecture separates UI from data services via a typed API layer. In Phase 2, we can connect a dedicated Node.js, Express.js, and MySQL backend hosted on Hostinger VPS or any cloud provider via secure HTTPS REST APIs.",
  },
  {
    id: "faq-5",
    category: "Technology",
    question: "Will 3D animations slow down my website on mobile?",
    answer:
      "No. We lazy-load all 3D canvases, clamp pixel ratios for mobile GPUs, respect prefers-reduced-motion settings, and provide lightweight static fallbacks if WebGL is unavailable.",
  },
  {
    id: "faq-6",
    category: "Support",
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes, we offer ongoing maintenance retainers covering performance monitoring, dependency updates, SEO audits, and feature iterations.",
  },
];

