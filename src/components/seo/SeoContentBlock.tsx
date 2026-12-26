interface SeoContentBlockProps {
  topic: string;
}

export function SeoContentBlock({ topic }: SeoContentBlockProps) {
  return (
    <section className="mx-auto mt-16 max-w-5xl space-y-6 rounded-2xl border border-slate-800/80 bg-slate-900/30 p-6 sm:p-10">
      <h2 className="font-display text-2xl font-bold text-white">
        {topic} — Engineered by Webcraft.in for High Google Rankings &amp; Scale
      </h2>
      <div className="space-y-4 text-sm leading-relaxed text-slate-300">
        <p>
          Webcraft.in (headquartered in Jaipur, Rajasthan, India) is a full-stack web engineering, 3D web design, and mobile app development studio. We partner with startups, hospitals, doctors, schools, real estate developers, D2C brands, and transport &amp; logistics enterprises across India and worldwide to build fast, conversion-focused digital platforms.
        </p>
        <p>
          Whether you are launching a custom Next.js website, an interactive Three.js &amp; React Three Fiber 3D experience, a Hospital or Doctor appointment portal, a School CRM, a Task Management workspace, a Transport SaaS platform, or a cross-platform Flutter mobile app, our engineering process prioritizes Core Web Vitals, clean TypeScript architecture, and long-term maintainability.
        </p>
        <p>
          Every project is built with semantic HTML5, responsive Tailwind CSS layouts for all mobile, tablet, and desktop viewports, canonical URLs, dynamic XML sitemaps, and structured JSON-LD data (ProfessionalService, Service, Article, FAQPage, and BreadcrumbList) so search engines like Google can crawl, index, and rank your business effectively.
        </p>
        <p>
          Our technology stack spans HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, GSAP, Motion, Three.js, Node.js, Express.js, PHP, MySQL, Flutter, Git, GitHub, Netlify, Hostinger, and cPanel—giving you a single reliable partner from initial UI/UX design to cloud deployment and ongoing growth.
        </p>
      </div>
    </section>
  );
}

