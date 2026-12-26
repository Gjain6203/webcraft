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
    ctaLabel: "Discuss Your 3D Website",
    relatedLinks: [
      { label: "UI/UX & Motion Design", href: "/services/ui-ux-motion-design" },
      { label: "Real Estate & Architecture", href: "/industries/real-estate-architecture" },
    ],
    sections: [
      {
        heading: "Use 3D for a clear purpose",
        body: "A property developer may want to explain the layout of a building. A product brand may want customers to rotate an object or explore details. A technology business may need a visual explanation of how its product works. We plan the interaction around that objective, not around animation alone.",
      },
      {
        heading: "Possible deliverables",
        bullets: [
          "Interactive product viewers with rotation and zoom.",
          "Architectural and real estate presentation experiences.",
          "Scroll-driven 3D scenes and guided product stories.",
          "WebGL integration with existing React or Next.js websites.",
          "Static alternatives for users whose devices or preferences do not support the full experience.",
        ],
      },
      {
        heading: "Performance and accessibility",
        body: "3D assets can be demanding on mobile devices. We review model complexity, textures, loading order and interaction requirements. Essential information and enquiry actions remain available outside the canvas, with reduced-motion options and fallbacks where appropriate.",
      },
      {
        heading: "Project workflow",
        body: "We agree on the scene and interactions, inspect supplied models or asset requirements, build a prototype, and test rendering on representative devices. Asset preparation and licensing are scoped separately when required.",
      },
    ],
    faqs: [
      { question: "Do all users need a powerful computer?", answer: "No. We plan simpler experiences or fallbacks where needed." },
      { question: "Can I use existing 3D models?", answer: "Yes, after reviewing their format, complexity and usage rights." },
      { question: "Can the experience be integrated into a current website?", answer: "In many cases, subject to its framework and performance constraints." },
      { question: "Does 3D hurt SEO?", answer: "Essential text and links should remain crawlable independently of the canvas." },
      { question: "Can you build a video-based alternative?", answer: "Yes, where video better supports the intended experience." },
    ],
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
    ctaLabel: "Discuss Your UI/UX Requirements",
    relatedLinks: [
      { label: "Next.js Web Development", href: "/services/nextjs-web-development" },
      { label: "Interactive 3D & WebGL", href: "/services/interactive-3d-webgl" },
    ],
    sections: [
      {
        heading: "Start with the user journey",
        body: "We identify the key tasks: reading a service, submitting an enquiry, comparing products, signing into a dashboard or completing a workflow. Design decisions follow those tasks instead of introducing effects that distract from them.",
      },
      {
        heading: "What we can design",
        bullets: [
          "Page layouts and responsive wireframes.",
          "Interface components, typography, color and spacing systems.",
          "Navigation, forms, tables, dashboards and feedback states.",
          "Interactive prototypes for reviewing important flows.",
          "Motion patterns that clarify state changes, navigation or content progression.",
        ],
      },
      {
        heading: "Design for real devices",
        body: "Mobile navigation, readable text, tap targets, keyboard focus and accessible contrast are considered alongside desktop layouts. Animation should support the experience without blocking important information or slowing common tasks.",
      },
      {
        heading: "From design to development",
        body: "We can translate approved designs into reusable React or Next.js components. Shared styles and component rules make it easier to maintain consistency as the product evolves.",
      },
    ],
    faqs: [
      { question: "Can you redesign only selected pages?", answer: "Yes. We can focus on existing high-priority pages or flows." },
      { question: "Do I need a new brand identity?", answer: "No. Existing branding can be preserved." },
      { question: "Can you design dashboards?", answer: "Yes. We prioritize data clarity and everyday workflows." },
      { question: "Can animation be reduced?", answer: "Yes, motion can be limited according to device and user preferences." },
      { question: "Do you implement the design?", answer: "Development can be included in the scope." },
    ],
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
    ctaLabel: "Plan Your Online Store",
    relatedLinks: [
      { label: "E-Commerce & D2C", href: "/industries/ecommerce-d2c" },
      { label: "Performance & SEO Audits", href: "/services/performance-seo-audits" },
    ],
    sections: [
      {
        heading: "Plan the store around your products",
        body: "A small catalog may need clear categories and enquiry buttons; a growing online store may need filters, stock information, customer accounts and payment integrations. We assess the product structure before recommending a platform or custom solution.",
      },
      {
        heading: "Storefront features we can scope",
        bullets: [
          "Product listing pages, collections, filters and search.",
          "Product detail pages with descriptions, media and variant selection.",
          "Cart, checkout or enquiry workflows according to the sales model.",
          "Inventory, order and customer data integration where supported.",
          "Mobile-friendly storefront design and structured product information.",
        ],
      },
      {
        heading: "Platform and integration choices",
        body: "We can discuss existing commerce platforms or a custom/headless architecture. The choice depends on administration needs, payment setup, inventory systems, budget and the team responsible for updates.",
      },
      {
        heading: "Launch considerations",
        body: "Before release, review product data, shipping and returns content, checkout behavior, payment test flows and tracking requirements. Avoid promising conversion results before collecting real customer data.",
      },
    ],
    faqs: [
      { question: "Can I keep my existing product catalog?", answer: "We can assess import or integration options." },
      { question: "Do you support payment gateways?", answer: "Integrations depend on the chosen gateway, platform and account approval." },
      { question: "Can I sell without online payments?", answer: "Yes, a catalog with enquiry or order requests can be scoped." },
      { question: "Will the store work on mobile?", answer: "Responsive design and mobile checkout usability are part of planning." },
      { question: "Can I update products myself?", answer: "We can discuss an appropriate product administration workflow." },
    ],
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
    ctaLabel: "Discuss Your Backend Requirements",
    relatedLinks: [
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Task Management Software", href: "/services/task-management-software" },
    ],
    sections: [
      {
        heading: "Where a backend adds value",
        body: "A static website is enough for some projects. Applications that need accounts, saved records, approvals, dashboards, reporting or synchronization require server-side logic and reliable data handling.",
      },
      {
        heading: "What we can scope",
        bullets: [
          "REST APIs for web and mobile applications.",
          "Authentication, authorization and role-based access.",
          "Database design, validation, pagination and reporting endpoints.",
          "Integration with existing business systems where documented APIs are available.",
          "Administrative interfaces and automated workflows within the agreed requirements.",
        ],
      },
      {
        heading: "Maintainability and data handling",
        body: "We plan database relationships, validation rules and error handling before connecting the interface. Access controls should be enforced on the backend, not only hidden in the frontend. Logging, backups and deployment configuration are discussed according to the sensitivity of the data.",
      },
      {
        heading: "Integration and handover",
        body: "For an existing API, we inspect its contract and authentication, test representative requests and handle failure states. Documentation should describe how to configure, run and extend the system.",
      },
    ],
    faqs: [
      { question: "Can you connect to an existing MySQL database?", answer: "Yes, after reviewing its schema and access requirements." },
      { question: "Can the same API support web and mobile?", answer: "An API designed around shared business rules can serve both." },
      { question: "Can you integrate third-party systems?", answer: "This depends on API access and provider limits." },
      { question: "Do you provide hosting?", answer: "We discuss compatible runtime and hosting requirements." },
      { question: "Can you improve an existing backend?", answer: "We can review the code and prioritize changes." },
    ],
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
    ctaLabel: "Request a Website Audit",
    relatedLinks: [
      { label: "Next.js Web Development", href: "/services/nextjs-web-development" },
      { label: "Custom Website Development", href: "/services/custom-website-development" },
    ],
    sections: [
      {
        heading: "What an audit examines",
        body: "We review indexable pages, titles, descriptions, heading structure, internal links, canonical URLs, redirects, sitemap coverage and robots settings. We also look at loading behavior, image delivery, scripts and layout stability.",
      },
      {
        heading: "From issue to implementation",
        body: "An audit should lead to prioritized actions, not just a list of scores. We separate crawl or navigation problems from content gaps and performance bottlenecks. Improvements may include reducing unnecessary JavaScript, optimizing media delivery, correcting metadata or improving page structure.",
      },
      {
        heading: "Measuring progress",
        body: "Use consistent test conditions and compare before-and-after results. Lighthouse lab tests are useful for diagnosis, while real-user performance and Search Console data help assess longer-term behavior. Rankings and conversions depend on factors beyond technical implementation.",
      },
    ],
    faqs: [
      { question: "Can you audit an existing website?", answer: "Yes. The public pages and available technical information provide a starting point." },
      { question: "Can you guarantee first-page rankings?", answer: "No. Search results depend on competition, relevance, content and other factors." },
      { question: "Do you change the whole design?", answer: "Not unless the findings justify it and the change is agreed." },
      { question: "Can you help with Search Console?", answer: "We can discuss verification, sitemap setup and indexing diagnostics." },
      { question: "How often should performance be checked?", answer: "After major releases and periodically as content or integrations change." },
    ],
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
    ctaLabel: "Discuss Your Hospital Website",
    relatedLinks: [
      { label: "Doctor & Clinic Websites", href: "/services/doctor-website-development" },
      { label: "Healthcare & Wellness", href: "/industries/healthcare-wellness" },
    ],
    sections: [
      {
        heading: "Structure the hospital information",
        body: "A hospital site may include departments, specialties, doctor profiles, facilities, visiting information, contact details and appointment instructions. Each section should answer a real patient question instead of relying on generic promotional text.",
      },
      {
        heading: "Features to scope",
        bullets: [
          "Department and specialty page templates.",
          "Doctor profiles and appointment enquiry flows.",
          "Facility, contact and location information.",
          "Patient-friendly navigation and mobile call actions.",
          "Administrative content updates and search-ready architecture.",
        ],
      },
      {
        heading: "Responsible handling of enquiries",
        body: "Medical information should be approved by the hospital's authorized staff. Collect only the details required for an enquiry, explain how they are handled and avoid collecting sensitive medical records through a general contact form unless the necessary safeguards are in place.",
      },
      {
        heading: "Launch planning",
        body: "We can discuss content migration, redirects, approved doctor photographs, review responsibility and staff training for updates. Patient-facing information should remain accurate as schedules or services change.",
      },
    ],
    faqs: [
      { question: "Can departments have separate pages?", answer: "Yes. A consistent template can support distinct approved content." },
      { question: "Can patients request appointments online?", answer: "An appropriate enquiry or booking integration can be scoped." },
      { question: "Who approves medical content?", answer: "The hospital's authorized clinical or communications team." },
      { question: "Can an existing hospital site be migrated?", answer: "Yes, after reviewing content, URLs and integrations." },
      { question: "Can you support multiple locations?", answer: "Location-specific pages and contact paths can be planned." },
    ],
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
    ctaLabel: "Discuss Your Clinic Website",
    relatedLinks: [
      { label: "Hospital Website Development", href: "/services/hospital-website-development" },
      { label: "Performance & SEO Audits", href: "/services/performance-seo-audits" },
    ],
    sections: [
      {
        heading: "Information patients need",
        body: "A doctor website should explain the specialty, consultation location, approved professional credentials, appointment process and available services. Clear mobile navigation matters for visitors who need to find contact information quickly.",
      },
      {
        heading: "Features to scope",
        bullets: [
          "Doctor profile with approved qualifications and experience.",
          "Clinic and treatment information pages.",
          "Appointment enquiry, call and contact links.",
          "Clinic location, consultation schedule and patient FAQs.",
          "Educational article templates for clinician-reviewed content.",
        ],
      },
      {
        heading: "Content quality and trust",
        body: "Clinical descriptions should be written or reviewed by qualified professionals and kept current. Avoid unsupported superiority claims, guaranteed results and copied medical content. The site should make it clear that online information does not replace an individual consultation.",
      },
      {
        heading: "Development and maintenance",
        body: "We discuss design, required pages, existing website redirects, content ownership, hosting and future updates. Contact details and consultation hours should be maintained by the practice.",
      },
    ],
    faqs: [
      { question: "Can you build a website for an individual specialist?", answer: "Yes, with pages tailored to the practice." },
      { question: "Can I show multiple clinic locations?", answer: "Yes, if accurate location and schedule information is supplied." },
      { question: "Can patients book appointments?", answer: "A request form or supported booking integration can be scoped." },
      { question: "Do you write medical claims?", answer: "Clinical claims require review and approval by the practice." },
      { question: "Can I add articles later?", answer: "A suitable content workflow can be planned." },
    ],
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
    ctaLabel: "Discuss School Software Requirements",
    relatedLinks: [
      { label: "School CRM Product", href: "/products/school-crm" },
      { label: "Full-Stack APIs", href: "/services/full-stack-apis" },
    ],
    sections: [
      {
        heading: "Map the school workflow",
        body: "Admissions, student records, attendance, timetables, fees, assessments and communications may currently sit in different tools or registers. The first step is identifying which records need to connect and who is responsible for keeping each one updated.",
      },
      {
        heading: "Modules that can be scoped",
        bullets: [
          "Admission enquiries and student registration.",
          "Class, section, subject, teacher and timetable records.",
          "Attendance and fee collection workflows.",
          "Exam records, homework and parent communication.",
          "Role-based dashboards and administrative reports.",
        ],
      },
      {
        heading: "Data and permissions",
        body: "Student information requires careful access management. Plan separate responsibilities for administrators, teachers, accountants and parents. Data import, exports, backups and permissions should be agreed and tested before onboarding.",
      },
      {
        heading: "Implementation approach",
        body: "Start with core master data and one or two high-value workflows, then add modules in stages. Staff training and migration requirements depend on the school's current processes.",
      },
    ],
    faqs: [
      { question: "Can this match our existing fee structure?", answer: "Custom rules can be discussed during requirements planning." },
      { question: "Can teachers and parents have separate access?", answer: "Role-specific interfaces can be scoped." },
      { question: "Can existing records be imported?", answer: "We can review file formats, field mapping and data quality." },
      { question: "Can we start with admissions and attendance?", answer: "A phased release is often practical." },
      { question: "Is this the same as your existing School CRM product?", answer: "This service is for custom requirements; the product page describes the packaged offering." },
    ],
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
    ctaLabel: "Discuss Your Task Workflow",
    relatedLinks: [
      { label: "Task Management Product", href: "/products/task-management" },
      { label: "Employee Time Tracker", href: "/products/employee-tracker" },
    ],
    sections: [
      {
        heading: "Identify the workflow",
        body: "Some teams work with simple task lists; others require approvals, project milestones, dependencies and workload reports. We map the actual steps from task creation to completion, including responsibility and escalation.",
      },
      {
        heading: "Modules that can be scoped",
        bullets: [
          "Projects, tasks, subtasks and milestones.",
          "Kanban, list or calendar views.",
          "Assignment, priority and due date management.",
          "Status changes, comments and activity records.",
          "Role-based visibility and project reporting.",
        ],
      },
      {
        heading: "Integrations and reporting",
        body: "Where required, the system can be planned to connect to existing employee records, timesheets or reporting systems. The integration scope should define source-of-truth records, permissions, duplicate handling and error recovery.",
      },
      {
        heading: "Development approach",
        body: "We prototype the most common task journey, agree on statuses and user roles, then implement the required views and backend rules. Test with representative users before expanding to less common workflows.",
      },
    ],
    faqs: [
      { question: "Can the status pipeline be customized?", answer: "Yes, within the agreed workflow rules." },
      { question: "Can managers and team members have different access?", answer: "Role-based permissions can be designed." },
      { question: "Can it connect to time tracking?", answer: "Integration can be scoped where compatible data and APIs exist." },
      { question: "Can I import tasks from another system?", answer: "We can review export formats and migration requirements." },
      { question: "Can projects be launched in phases?", answer: "Yes, start with the essential workflow." },
    ],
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
    ctaLabel: "Discuss Transport Software Requirements",
    relatedLinks: [
      { label: "FleetPro Product", href: "/products/fleetpro" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
    ],
    sections: [
      {
        heading: "Understand the transport process",
        body: "A typical trip involves several records: the vehicle, driver, client, route, dispatch details, freight documents, expenses and settlement. Separating these into disconnected spreadsheets makes reconciliation difficult. A well-designed system connects related records while preserving responsibility for updates.",
      },
      {
        heading: "Modules that can be scoped",
        bullets: [
          "Vehicle and driver management.",
          "Trip assignment, dispatch and trip status.",
          "LR/Bilty document generation and client records.",
          "Fuel, trip expenses and maintenance records.",
          "Billing, settlement and branch reports.",
        ],
      },
      {
        heading: "Deployment and integration",
        body: "We discuss web, mobile and administrative interfaces according to staff and driver needs. GPS tracking, accounting integrations, notifications and other external services require separate confirmation of requirements, provider access and permissions.",
      },
      {
        heading: "Build in stages",
        body: "Start with master records and trip workflows, then add billing, expense controls and reporting. Confirm document formats, tax requirements and operational responsibilities before launch.",
      },
    ],
    faqs: [
      { question: "Can LR/Bilty formats be customized?", answer: "Document requirements can be reviewed during scoping." },
      { question: "Can multiple branches use one system?", answer: "Branch permissions and reporting can be designed." },
      { question: "Can drivers use mobile interfaces?", answer: "A driver workflow can be scoped around supported devices." },
      { question: "Does this automatically include live GPS?", answer: "No. Live tracking requires a separately scoped integration." },
      { question: "What is FleetPro?", answer: "FleetPro is our product offering; this service addresses custom transport workflows." },
    ],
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
    ctaLabel: "Plan Your Website",
    relatedLinks: [
      { label: "Next.js Web Development", href: "/services/nextjs-web-development" },
      { label: "UI/UX & Motion Design", href: "/services/ui-ux-motion-design" },
    ],
    sections: [
      {
        heading: "What should your website achieve?",
        body: "A service business may need qualified enquiries. A retailer may need an understandable catalog. A professional practice may need trustworthy information and clear contact options. We begin by deciding which actions matter and how each page supports them.",
      },
      {
        heading: "What we can build",
        bullets: [
          "Responsive business websites and focused landing pages.",
          "Dedicated services, industries, portfolio and contact pages.",
          "Enquiry forms and relevant contact actions.",
          "Content templates, search-friendly structure and administrative workflows.",
          "Existing website redesigns and migrations with redirect planning.",
        ],
      },
      {
        heading: "Practical scope and launch",
        body: "We agree on pages, content responsibility, design direction and integrations before development. During testing, review navigation, forms, accessibility, mobile layouts and important metadata. Hosting and maintenance arrangements should be clear before handover.",
      },
    ],
    faqs: [
      { question: "Can I keep my existing domain?", answer: "Yes, subject to domain and hosting access." },
      { question: "Can I supply my own images and content?", answer: "Yes. We can work with approved existing assets." },
      { question: "Can I change the website later?", answer: "The content update process depends on the chosen implementation." },
      { question: "Can you improve my existing site rather than rebuild it?", answer: "Yes, after reviewing the existing structure." },
      { question: "What determines the timeline?", answer: "Page count, content readiness, integrations and feedback." },
    ],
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
    ctaLabel: "Discuss Your Mobile App",
    relatedLinks: [
      { label: "Full-Stack APIs", href: "/services/full-stack-apis" },
      { label: "Custom Website Development", href: "/services/custom-website-development" },
    ],
    sections: [
      {
        heading: "Choose the right mobile experience",
        body: "Not every workflow requires a native-style app. Some can be handled with a responsive website or progressive web app. Where device-specific features, frequent use or offline needs justify an application, we plan the supported platforms and technology accordingly.",
      },
      {
        heading: "Features we can scope",
        bullets: [
          "User registration, sign-in and account management.",
          "Mobile dashboards, forms, search and status updates.",
          "Business workflows connected to backend APIs.",
          "Notifications, camera access or location features when justified and approved.",
          "Error, loading and connectivity states.",
        ],
      },
      {
        heading: "Development and platform requirements",
        body: "We use cross-platform technologies such as Flutter where suitable. Backend integration, device permissions, store accounts, privacy information and distribution requirements should be considered early. App publication depends on platform review and account access.",
      },
    ],
    faqs: [
      { question: "Can one codebase support Android and iOS?", answer: "Cross-platform frameworks can share much of the implementation, with platform-specific testing." },
      { question: "Can you connect an existing API?", answer: "Yes, after reviewing its documentation and authentication." },
      { question: "Can the app work offline?", answer: "Offline behavior must be scoped around the data and synchronization needs." },
      { question: "Do you handle app store deployment?", answer: "Deployment support can be discussed, subject to required accounts and reviews." },
      { question: "Can we start with an MVP?", answer: "Yes, prioritize the core workflow first." },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

