import { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "nextjs-web-development",
    title: "Next.js & React Web Development",
    shortTitle: "Next.js Development",
    tagline: "Blazing-fast, SEO-first web applications built on the modern React ecosystem.",
    description:
      "We architect production-grade Next.js App Router applications with TypeScript, server-side rendering, and edge caching—delivering instant page loads and top-tier search rankings.",
    icon: "Code2",
    deliverables: [
      "Custom Next.js App Router architecture",
      "TypeScript strict-mode codebase",
      "Core Web Vitals optimization",
      "Technical SEO, sitemaps & structured data",
      "Automated CI/CD & preview deployments",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Netlify"],
    timeline: "3 – 6 Weeks",
    startingPrice: "₹75,000 / $1,200",
    featured: true,
    seo: {
      title: "Next.js & React Web Development Services | Webcraft05",
      description:
        "Custom Next.js App Router and TypeScript web development for high-speed, SEO-optimized digital products.",
      keywords: ["Next.js development", "React agency India", "TypeScript web apps"],
    },
    ctaLabel: "Discuss Your Next.js Project",
    relatedLinks: [
      { label: "Custom Website Development", href: "/services/custom-website-development" },
      { label: "Performance & SEO Audits", href: "/services/performance-seo-audits" },
    ],
    sections: [
      {
        heading: "When Next.js makes sense",
        body: "Next.js is a useful option for websites that need public content alongside dynamic features, such as a product catalog, knowledge hub, enquiry flow or customer dashboard. It allows public pages to be rendered in a search-friendly way while interactive components handle the actions users perform in the browser.",
      },
      {
        heading: "What we can build",
        bullets: [
          "Business websites with reusable layouts, service pages and content sections.",
          "Product websites, landing pages and marketing sites with structured navigation.",
          "Web applications with authenticated dashboards, API integration and role-based interfaces.",
          "Existing React website upgrades, with attention to route migration and metadata.",
          "Search-ready page templates, image handling and performance improvements.",
        ],
      },
      {
        heading: "Development approach",
        body: "We map pages and user journeys first, then choose rendering and caching strategies that fit each route. We organize shared components and typed data, connect agreed APIs, and test forms and responsive behavior. For existing projects, we assess compatibility before changing the framework or dependencies.",
      },
      {
        heading: "Launch and maintenance",
        body: "We discuss deployment options, environment configuration, redirect requirements and handover before launch. Post-launch work can include content updates, feature additions and performance monitoring.",
      },
    ],
    faqs: [
      { question: "Can you migrate an existing React site?", answer: "Yes, after reviewing dependencies, routes, authentication and deployment requirements." },
      { question: "Will Next.js automatically improve rankings?", answer: "No. Rendering, content quality, crawlability and actual user experience still matter." },
      { question: "Can I use Netlify?", answer: "Yes, subject to the features and runtime requirements of the project." },
      { question: "Can you integrate my current backend?", answer: "We can assess available APIs, authentication and data formats." },
      { question: "Do you provide ongoing updates?", answer: "Maintenance can be included in the agreed scope." },
    ],
  },
  {
    slug: "interactive-3d-webgl",
    title: "Interactive 3D & WebGL Experiences",
    shortTitle: "3D & WebGL",
    tagline: "Immersive Three.js & React Three Fiber visuals that captivate without slowing down.",
    description:
      "Stand out with custom 3D product configurators, interactive hero scenes, and spatial storytelling powered by Three.js and React Three Fiber—complete with mobile optimization and graceful WebGL fallbacks.",
    icon: "Box",
    deliverables: [
      "Custom Three.js / React Three Fiber scenes",
      "Lazy-loaded 3D assets & Draco compression",
      "Interactive camera & shader effects",
      "Static SVG/CSS fallbacks for low-power devices",
      "60fps performance tuning",
    ],
    techStack: ["Three.js", "React Three Fiber", "Drei", "GLSL", "GSAP"],
    timeline: "2 – 5 Weeks",
    startingPrice: "₹90,000 / $1,500",
    featured: true,
    seo: {
      title: "Interactive 3D & WebGL Development | Webcraft05",
      description:
        "High-performance Three.js and React Three Fiber 3D web experiences with mobile optimization and WebGL fallbacks.",
      keywords: ["Three.js agency", "React Three Fiber", "WebGL development"],
    },
  },
  {
    slug: "ui-ux-motion-design",
    title: "UI/UX & Motion Design",
    shortTitle: "UI/UX & Motion",
    tagline: "Editorial interfaces paired with purposeful GSAP & Motion micro-interactions.",
    description:
      "We design conversion-focused interfaces and design systems that feel effortless. Every scroll reveal, page transition, and micro-interaction is crafted with GSAP and Motion while respecting reduced-motion preferences.",
    icon: "Sparkles",
    deliverables: [
      "Figma design system & component library",
      "Responsive mobile-first layouts",
      "GSAP ScrollTrigger & Motion choreography",
      "WCAG AA accessibility compliance",
      "Interactive prototypes",
    ],
    techStack: ["Figma", "GSAP", "Motion", "Tailwind CSS", "Radix UI"],
    timeline: "2 – 4 Weeks",
    startingPrice: "₹55,000 / $900",
    featured: true,
    seo: {
      title: "UI/UX & Motion Design Studio | Webcraft05",
      description:
        "Conversion-focused UI/UX design systems and GSAP/Motion animations for modern web applications.",
      keywords: ["UI UX design", "GSAP animations", "Motion design agency"],
    },
  },
  {
    slug: "ecommerce-platforms",
    title: "High-Conversion E-Commerce Platforms",
    shortTitle: "E-Commerce",
    tagline: "Headless storefronts engineered for speed, trust, and higher average order value.",
    description:
      "From custom D2C storefronts to B2B ordering portals, we build headless e-commerce experiences with instant search, smooth cart flows, and seamless payment gateway integrations.",
    icon: "ShoppingBag",
    deliverables: [
      "Headless storefront with instant filtering",
      "Custom cart & multi-step checkout",
      "Razorpay / Stripe payment integration",
      "Inventory & order management hooks",
      "Schema.org Product structured data",
    ],
    techStack: ["Next.js", "TypeScript", "Stripe", "Razorpay", "Tailwind CSS"],
    timeline: "4 – 8 Weeks",
    startingPrice: "₹1,20,000 / $2,000",
    featured: false,
    seo: {
      title: "Headless E-Commerce Development | Webcraft05",
      description:
        "Fast, conversion-optimized headless e-commerce storefronts built with Next.js and TypeScript.",
      keywords: ["Headless ecommerce", "Next.js storefront", "D2C web development"],
    },
  },
  {
    slug: "full-stack-apis",
    title: "Full-Stack & REST API Architecture",
    shortTitle: "Full-Stack APIs",
    tagline: "Scalable Node.js, Express, and MySQL backends ready for enterprise workloads.",
    description:
      "When your product outgrows static data, we engineer secure REST APIs, admin dashboards, CRM integrations, and MySQL databases hosted on dedicated VPS or cloud infrastructure.",
    icon: "Server",
    deliverables: [
      "Node.js + Express + TypeScript REST APIs",
      "MySQL schema design & query optimization",
      "JWT / OAuth2 authentication & RBAC",
      "Custom Admin & CMS dashboards",
      "Automated backups & API documentation",
    ],
    techStack: ["Node.js", "Express.js", "TypeScript", "MySQL", "Docker"],
    timeline: "4 – 8 Weeks",
    startingPrice: "₹1,10,000 / $1,800",
    featured: false,
    seo: {
      title: "Full-Stack Node.js & REST API Development | Webcraft05",
      description:
        "Secure Node.js, Express.js, TypeScript, and MySQL backend development for scalable web applications.",
      keywords: ["Node.js backend", "REST API development", "MySQL architecture"],
    },
  },
  {
    slug: "performance-seo-audits",
    title: "Performance & Technical SEO Audits",
    shortTitle: "Performance & SEO",
    tagline: "Improve website loading speed, mobile usability, and technical SEO for a better customer experience.",
    description:
      "We diagnose bundle bloat, render-blocking scripts, and technical SEO gaps—implementing concrete fixes that boost organic traffic and lower bounce rates.",
    icon: "Gauge",
    deliverables: [
      "Core Web Vitals & bundle analysis",
      "Image & font optimization (AVIF/WebP)",
      "Structured data & canonical architecture",
      "Server-side rendering migration",
      "Detailed before/after benchmark report",
    ],
    techStack: ["Lighthouse", "Next.js", "Web Vitals", "Schema.org"],
    timeline: "1 – 2 Weeks",
    startingPrice: "₹35,000 / $600",
    featured: false,
    seo: {
      title: "Web Performance & Technical SEO Audits | Webcraft05",
      description:
        "Comprehensive Core Web Vitals optimization and technical SEO audits for Next.js and React websites.",
      keywords: ["Core Web Vitals optimization", "Technical SEO audit", "Next.js performance"],
    },
  },
  {
    slug: "hospital-website-development",
    title: "Hospital Website Development",
    shortTitle: "Hospital Website",
    tagline: "Patient-first hospital portals with department directories, doctor schedules, and online appointment booking.",
    description:
      "We build fast, accessible hospital websites with multi-specialty department pages, doctor profiles, emergency contact highlights, and seamless appointment enquiry forms.",
    icon: "Building2",
    deliverables: [
      "Department & specialty landing pages",
      "Doctor directory & OPD schedule",
      "Online appointment & enquiry forms",
      "Lab report & patient portal integration",
      "Local SEO & Hospital Schema markup",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Netlify Forms"],
    timeline: "3 – 5 Weeks",
    startingPrice: "₹65,000 / $950",
    featured: false,
    seo: {
      title: "Hospital Website Development | Webcraft05",
      description:
        "Custom hospital website design and development with department directories, doctor profiles, and appointment booking.",
      keywords: ["hospital website development", "healthcare web design", "hospital portal"],
    },
  },
  {
    slug: "doctor-website-development",
    title: "Doctor & Clinic Website Development",
    shortTitle: "Doctor Website",
    tagline: "Personal branding and clinic booking websites designed to build patient trust.",
    description:
      "Dedicated websites for doctors, dentists, and specialty clinics—featuring treatment guides, patient testimonials, clinic timings, and instant WhatsApp/appointment booking.",
    icon: "Stethoscope",
    deliverables: [
      "Doctor bio, qualifications & awards",
      "Treatment & procedure pages",
      "Clinic location & Google Maps integration",
      "Instant appointment request form",
      "Mobile-first, fast-loading layout",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    timeline: "2 – 3 Weeks",
    startingPrice: "₹35,000 / $550",
    featured: false,
    seo: {
      title: "Doctor & Clinic Website Development | Webcraft05",
      description:
        "Professional doctor and clinic websites with appointment booking, treatment pages, and local SEO.",
      keywords: ["doctor website", "clinic website design", "medical portfolio website"],
    },
  },
  {
    slug: "school-crm-software",
    title: "School CRM & Management Portal",
    shortTitle: "School CRM",
    tagline: "Complete admissions, student records, fee tracking, and parent communication CRM.",
    description:
      "A modern School CRM built for schools, colleges, and coaching institutes to manage admission enquiries, student attendance, fee reminders, and parent-teacher communication.",
    icon: "GraduationCap",
    deliverables: [
      "Admission lead & enquiry pipeline",
      "Student, class & attendance management",
      "Fee tracking & receipt generation",
      "Parent & teacher role-based dashboards",
      "REST API & MySQL backend ready",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MySQL"],
    timeline: "5 – 8 Weeks",
    startingPrice: "₹1,25,000 / $1,900",
    featured: false,
    seo: {
      title: "School CRM & Management Software | Webcraft05",
      description:
        "Custom School CRM for admissions, student management, fee tracking, and parent communication.",
      keywords: ["school CRM", "school management software", "education CRM"],
    },
  },
  {
    slug: "task-management-software",
    title: "Task Management & Team Productivity App",
    shortTitle: "Task Management",
    tagline: "Custom Kanban boards, sprint tracking, and team collaboration workspaces.",
    description:
      "Tailored task management and workflow automation platforms for agencies, startups, and operations teams—featuring Kanban boards, deadlines, role permissions, and real-time updates.",
    icon: "CheckSquare",
    deliverables: [
      "Kanban, list & calendar task views",
      "Project, milestone & deadline tracking",
      "Team roles, comments & activity logs",
      "Automated notifications & reminders",
      "Scalable REST API architecture",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"],
    timeline: "4 – 7 Weeks",
    startingPrice: "₹1,10,000 / $1,700",
    featured: false,
    seo: {
      title: "Custom Task Management Software | Webcraft05",
      description:
        "Build custom task management, Kanban, and team productivity web applications with Next.js and TypeScript.",
      keywords: ["task management software", "project management app", "Kanban web app"],
    },
  },
  {
    slug: "transport-saas-platform",
    title: "Transport & Logistics SaaS Platform",
    shortTitle: "Transport SaaS",
    tagline: "Fleet tracking, booking dispatch, bilty/invoice generation, and route management SaaS.",
    description:
      "End-to-end Transport & Logistics SaaS for fleet owners, transporters, and logistics startups—covering trip dispatch, driver management, consignment tracking, and automated billing.",
    icon: "Truck",
    deliverables: [
      "Fleet, driver & vehicle management",
      "Trip dispatch & consignment tracking",
      "Automated LR / Bilty & GST invoicing",
      "Multi-tenant SaaS admin dashboard",
      "GPS & third-party API integrations",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MySQL"],
    timeline: "6 – 10 Weeks",
    startingPrice: "₹1,50,000 / $2,400",
    featured: false,
    seo: {
      title: "Transport & Logistics SaaS Development | Webcraft05",
      description:
        "Custom Transport SaaS for fleet management, trip dispatch, consignment tracking, and billing.",
      keywords: ["transport SaaS", "fleet management software", "logistics SaaS"],
    },
  },
  {
    slug: "custom-website-development",
    title: "Custom Website Design & Development",
    shortTitle: "Custom Website",
    tagline: "Bespoke, brand-first websites engineered from scratch—no generic templates.",
    description:
      "Every business is unique. We design and code custom websites tailored to your brand identity, conversion goals, and SEO strategy using Next.js, TypeScript, and modern motion.",
    icon: "Globe",
    deliverables: [
      "100% custom UI/UX design",
      "Responsive mobile-first frontend",
      "Interactive animations & 3D options",
      "Technical SEO & sitemap setup",
      "Netlify edge deployment & forms",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Motion"],
    timeline: "3 – 5 Weeks",
    startingPrice: "₹55,000 / $900",
    featured: false,
    seo: {
      title: "Custom Website Design & Development | Webcraft05",
      description:
        "Bespoke custom website development using Next.js, TypeScript, and Tailwind CSS.",
      keywords: ["custom website development", "bespoke web design", "Next.js website"],
    },
  },
  {
    slug: "mobile-app-development",
    title: "Mobile & Web App Development",
    shortTitle: "App Development",
    tagline: "Cross-platform Android, iOS, and Progressive Web Apps built for scale.",
    description:
      "We build high-performance mobile apps and web applications with unified backends, smooth native-like UI, push notifications, and secure API integrations.",
    icon: "Smartphone",
    deliverables: [
      "Android & iOS cross-platform apps",
      "Progressive Web App (PWA) support",
      "Secure authentication & REST APIs",
      "Play Store & App Store deployment",
      "Admin dashboard & analytics",
    ],
    techStack: ["React Native", "Flutter", "Next.js", "TypeScript", "Node.js"],
    timeline: "6 – 10 Weeks",
    startingPrice: "₹1,40,000 / $2,200",
    featured: false,
    seo: {
      title: "Mobile & Web App Development | Webcraft05",
      description:
        "Cross-platform Android, iOS, and web app development services by Webcraft05.",
      keywords: ["app development", "mobile app development", "Android iOS app"],
    },
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

