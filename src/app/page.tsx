import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  ADDITIONAL_INDUSTRY_SHOWCASE,
  HERO_ASSETS,
  SHOWCASE_VIDEOS,
  blogPosts,
  companyInfo,
  contactInfo,
  faqs,
  getBlogImage,
  getIndustryImage,
  getServiceImage,
  industries,
  projects,
  services,
  softwareProducts,
  techStackCategories,
} from "@/data";
import { buildMetadata } from "@/lib/seo";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { VideoShowcase } from "@/components/ui/VideoShowcase";

export const metadata = buildMetadata({
  title: "Website & Software Development Company in Jaipur | Webcraft05",
  description:
    "Webcraft05 designs and develops custom websites, interactive 3D experiences, mobile apps, CRM/ERP software, and SEO-ready platforms for businesses in Jaipur and across India.",
  path: "/",
});

const trustIndicators = [
  "Custom-built solutions",
  "Mobile-first development",
  "SEO-friendly architecture",
  "Transparent development process",
  "Post-launch support",
];

const processSteps = [
  { step: "01", title: "Discovery & Requirements", desc: "Aligning on business goals, target audience, and scope." },
  { step: "02", title: "Research & Strategy", desc: "Information architecture, keyword mapping, and technical planning." },
  { step: "03", title: "UI/UX Design", desc: "Editorial layouts, responsive wireframes, and interactive prototypes." },
  { step: "04", title: "Development", desc: "Clean Next.js, TypeScript, 3D, or full-stack engineering." },
  { step: "05", title: "Testing & Optimization", desc: "Core Web Vitals, cross-device QA, and accessibility checks." },
  { step: "06", title: "Deployment", desc: "Zero-downtime launch on Netlify or cloud infrastructure." },
  { step: "07", title: "Support & Maintenance", desc: "Ongoing updates, monitoring, and feature iterations." },
];

const primaryServiceSlugs = [
  "nextjs-web-development",
  "mobile-app-development",
  "ui-ux-motion-design",
  "ecommerce-platforms",
  "full-stack-apis",
  "performance-seo-audits",
  "interactive-3d-webgl",
];

export default function HomePage() {
  const featuredServices = primaryServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const featuredProjects = projects.slice(0, 4);
  const latestPosts = [...blogPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="overflow-hidden">
      <JsonLd data={faqJsonLd} />

      {/* 1. Split-Layout Hero with Showreel */}
      <section className="relative border-b border-[#243044] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#101827] via-[#060B16] to-[#060B16]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="font-display text-[clamp(2.125rem,4.5vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-[#F8FAFC]">
              Websites and Software That Work for Your Business
            </h1>
            <p className="max-w-xl text-base leading-[1.65] text-[#B8C2CE] sm:text-[17px]">
              We design and develop websites, mobile applications and custom software that help businesses attract customers, simplify operations and grow with confidence.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/get-a-quote"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#FF9F24] px-6 py-3 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#FFB347]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#263140] bg-[#101722] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#94A3B8]"
              >
                View Our Work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <VideoShowcase
              videoSrc={HERO_ASSETS.video}
              posterSrc={HERO_ASSETS.image}
              alt={HERO_ASSETS.alt}
              priority
              playLabel="Watch Showreel"
            />
          </div>
        </div>

        {/* 2. Trust & Credibility Strip */}
        <div className="border-t border-[#243044] bg-[#101827]/50">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
            {trustIndicators.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#F8FAFC]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF9D24]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Development Services — 6-card balanced grid + 7th featured horizontal */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-[44px]">
              Our Development Services
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#B8C2CE]">
              From launching a business website to developing custom software, we build digital solutions around your business requirements.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.slice(0, 6).map((service, idx) => {
            const img = getServiceImage(service.slug);
            return (
              <FadeIn key={service.slug} delay={idx * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#263140] bg-[#101722]/80 transition-colors hover:border-[#38BDF8]/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090E18]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8C2CE]">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-end border-t border-[#263140] pt-4 text-xs font-semibold text-[#FF9F24]">
                      Explore Service →
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>

        {/* 7th Service: Featured Horizontal Layout */}
        {featuredServices[6] && (
          <Link
            href={`/services/${featuredServices[6].slug}`}
            className="group mt-6 grid items-center gap-6 overflow-hidden rounded-2xl border border-[#263140] bg-[#101722]/80 transition-colors hover:border-[#FF9F24]/60 md:grid-cols-12"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090E18] md:col-span-5">
              <Image
                src={getServiceImage(featuredServices[6].slug).src}
                alt={getServiceImage(featuredServices[6].slug).alt}
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6 md:col-span-7 md:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#FF9F24]">
                {featuredServices[6].shortTitle}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B8C2CE] sm:text-base">
                {featuredServices[6].tagline}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF9F24]">
                Explore Interactive 3D Websites <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        )}
      </section>

      {/* 4. Interactive 3D Website Showcase */}
      <section className="border-y border-[#243044] bg-[#101827]/40">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Interactive 3D Experiences
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Immersive 3D Websites That Stand Out
            </h2>
            <p className="text-base leading-relaxed text-[#A1ADBE]">
              Showcase real estate, products, and technology with smooth, mobile-optimized Three.js and WebGL experiences paired with fast static fallbacks.
            </p>
            <Link
              href="/services/interactive-3d-webgl"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9D24] px-6 py-3 text-sm font-semibold text-[#111827] hover:bg-[#ffb04d]"
            >
              Explore 3D Websites <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <VideoShowcase
              videoSrc={SHOWCASE_VIDEOS.interactive3d.video}
              posterSrc={SHOWCASE_VIDEOS.interactive3d.poster}
              alt={SHOWCASE_VIDEOS.interactive3d.alt}
              playLabel="Play Experience"
            />
          </div>
        </div>
      </section>

      {/* 5. CRM, ERP & SaaS Showcase */}
      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <VideoShowcase
            videoSrc={SHOWCASE_VIDEOS.crmSaas.video}
            posterSrc={SHOWCASE_VIDEOS.crmSaas.poster}
            alt={SHOWCASE_VIDEOS.crmSaas.alt}
            playLabel="Play Software Showcase"
          />
        </div>
        <div className="order-1 space-y-5 lg:order-2 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Business Software Solutions
          </p>
          <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            CRM, ERP &amp; Custom SaaS Platforms
          </h2>
          <p className="text-base leading-relaxed text-[#A1ADBE]">
            Replace scattered spreadsheets with tailored CRM Development, ERP Solutions, Business Automation, and Analytics &amp; Reporting built for your team.
          </p>
          <ul className="space-y-2 text-sm text-[#F8FAFC]">
            {[
              "CRM Development & Lead Pipelines",
              "ERP Solutions & Inventory Control",
              "Business Automation & Custom SaaS",
              "Analytics, GST Billing & Reporting",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF9D24]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 rounded-xl border border-[#243044] bg-[#101827] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#FF9D24] hover:text-[#FF9D24]"
          >
            Discuss Your Software Requirements <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 6. Our Software Products */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Our Software Products
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Business-Ready CRM, ERP &amp; SaaS Platforms
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {softwareProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-[#243044] bg-[#101827]/70 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#38BDF8]">{product.category}</span>
                  <span className="rounded-full border border-[#243044] bg-[#060B16] px-2.5 py-0.5 text-[11px] font-medium text-[#FF9D24]">
                    {product.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#F8FAFC]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-[#A1ADBE]">{product.description}</p>
              </div>
              <div className="mt-5 flex gap-3 border-t border-[#243044] pt-4">
                <Link
                  href={`/products/${product.slug}`}
                  className="flex-1 rounded-lg border border-[#243044] bg-[#060B16] px-3 py-2 text-center text-xs font-semibold text-[#F8FAFC] hover:border-[#38BDF8]"
                >
                  View Details
                </Link>
                <Link
                  href={
                    product.status === "In Development"
                      ? `/get-a-quote?projectType=${encodeURIComponent(product.name)}`
                      : `/consultation?product=${encodeURIComponent(product.name)}`
                  }
                  className="flex-1 rounded-lg bg-[#FF9F24] px-3 py-2 text-center text-xs font-semibold text-[#111827] hover:bg-[#FFB347]"
                >
                  {product.status === "In Development" ? "Register Interest" : "Request Demo"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Featured Work */}
      <section className="border-y border-[#243044] bg-[#101827]/40">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
                Featured Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Selected Case Studies
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              Explore all 7 projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#243044] bg-[#060B16] p-7 transition-all hover:border-[#FF9D24]/60"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#38BDF8]">{project.category}</span>
                    <span className="text-[#A1ADBE]">{project.industry}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1ADBE]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#243044] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#243044] bg-[#101827] px-2.5 py-1 text-xs text-[#A1ADBE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#FF9D24]">Case Study →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Industries We Serve — All 9 Industry Images */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
              Industries We Serve
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Tailored Platforms by Sector
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
          >
            All industries <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries
            .filter((i) => i.slug !== "fintech-banking")
            .map((industry) => {
              const img = getIndustryImage(industry.slug);
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60 transition-all hover:border-[#38BDF8]/60"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#060B16]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A1ADBE]">{industry.tagline}</p>
                  </div>
                </Link>
              );
            })}

          {ADDITIONAL_INDUSTRY_SHOWCASE.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group overflow-hidden rounded-2xl border border-[#243044] bg-[#101827]/60 transition-all hover:border-[#38BDF8]/60"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#060B16]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#A1ADBE]">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Why Choose Webcraft05 (Light Editorial Section) */}
      <section className="bg-[#F5F5F1] text-[#111827]">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
              Why Webcraft05
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#111827] sm:text-4xl">
              Built for Clarity, Speed &amp; Long-Term Reliability
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {companyInfo.values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-300/80 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-[#111827]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Development Process & Tech Stack */}
      <section className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            How We Work
          </h2>
        </div>

        <ol className="mt-10 grid gap-6 border-l border-[#263140] pl-6 md:grid-cols-2 md:border-l-0 md:pl-0 lg:grid-cols-4">
          {processSteps.map((item) => (
            <li key={item.step} className="relative border-b border-[#263140] pb-5">
              <span className="font-display text-sm font-bold text-[#FF9F24]">{item.step}</span>
              <h3 className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#B8C2CE]">{item.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 border-t border-[#263140] pt-12 md:grid-cols-3">
          {techStackCategories.map((group) => (
            <div key={group.category}>
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-[#F8FAFC]">
                {group.category.includes("Mobile") ? (
                  <Smartphone className="h-4 w-4 text-[#38BDF8]" />
                ) : (
                  <Code2 className="h-4 w-4 text-[#FF9F24]" />
                )}
                {group.category}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8C2CE]">
                {group.items.join(" • ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Latest Insights — With 16:9 Blog Images */}
      <section className="border-t border-[#243044] bg-[#101827]/30">
        <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
                Latest Insights
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                Engineering &amp; Growth Articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:underline"
            >
              Read all articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => {
              const img = getBlogImage(post.slug);
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#243044] bg-[#060B16] transition-all hover:border-[#38BDF8]/60"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#101827]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#A1ADBE]">
                        <span className="font-semibold text-[#38BDF8]">{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#FF9D24]">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1ADBE]">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#243044] pt-3 text-xs">
                      <span className="text-[#A1ADBE]">
                        {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="font-semibold text-[#FF9D24]">Read Article →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#FF9D24]">
            Support &amp; Answers
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="mx-auto max-w-[1360px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#263140] bg-[#101722] p-8 text-center sm:p-14">
          <h2 className="font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl lg:text-[44px]">
            Let&apos;s Build Something That Works for Your Business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#B8C2CE]">
            Whether you need a new website, mobile application or custom business software, tell us what you have in mind and we can discuss your requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[46px] items-center rounded-lg bg-[#FF9F24] px-6 py-3 text-sm font-semibold text-[#111827] hover:bg-[#FFB347]"
            >
              Get a Project Quote
            </Link>
            <Link
              href="/consultation"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#263140] bg-[#090E18] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#94A3B8]"
            >
              Book a Consultation
            </Link>
            <Link
              href="/project-estimator"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#263140] bg-[#090E18] px-6 py-3 text-sm font-semibold text-[#B8C2CE] hover:text-[#F8FAFC]"
            >
              Project Estimator
            </Link>
            <Link
              href="/free-website-audit"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#263140] bg-[#090E18] px-6 py-3 text-sm font-semibold text-[#B8C2CE] hover:text-[#F8FAFC]"
            >
              Website Audit
            </Link>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#263140] bg-[#090E18] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#94A3B8]"
            >
              <Mail className="h-4 w-4 text-[#FF9F24]" />
              {contactInfo.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
